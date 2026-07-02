using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Repositories.SqlServer.Interfaces.Base
{
    public class FilterElement
    {
        public enum FilterOperation
        {
            Equals,
            NotEquals,
            Grater,
            Smaller,
            GraterOrEquals,
            SmallerOrEquals,
            Contains
        }

        public enum FilterLogicalOperators
        {
            And,
            Or
        }

        public string Member { get; set; }
        public FilterOperation Operation { get; set; }
        public object Value { get; set; }
        public FilterLogicalOperators LOperation { get; set; }

        public FilterElement(string member, FilterOperation operation, object value, FilterLogicalOperators loperation = FilterLogicalOperators.And)
        {
            this.Member = member;
            this.Operation = operation;
            this.Value = value;
            this.LOperation = loperation;
        }

        public string GetOperationString()
        {
            switch (this.Operation)
            {
                case FilterOperation.Equals:
                    return "=";
                case FilterOperation.NotEquals:
                    return "<>";
                case FilterOperation.Grater:
                    return ">";
                case FilterOperation.Smaller:
                    return "<";
                case FilterOperation.GraterOrEquals:
                    return ">=";
                case FilterOperation.SmallerOrEquals:
                    return "<=";
                case FilterOperation.Contains:
                    return ".Contains";
                default:
                    return string.Empty;
            }
        }
    }
}