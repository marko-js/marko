// tags/show-label.marko
const $template = "<button> </button>";
const $input_label = ($scope, input_label) => _text($scope.a, input_label);

// template.marko
const $catch_content__filters_label = /*@__PURE__*/ _closure_get(4, ($scope) => $input_label($scope.a, $scope._.c), "a0", 0, "a4", 0);
const $catch_content = _content$1("a2", /*@__PURE__*/ ((_w0) => `<div>${_w0}</div>`)($template), /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)("D l"), $catch_content__filters_label);
