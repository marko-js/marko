// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b");
const $setup = ($_) => {};
const $wrap_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "caller");
const $input_title = ($scope, input_title) => $input$1($scope["#childScope/0"], {
	title: input_title,
	content: $wrap_content($scope)
});
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

// tags/wrap.marko
const $template = "<div>own</div>";
const $walks = " b";
const $setup = ($_) => {};
const $input__script = _script("__tests__/tags/wrap.marko/effect/input#0", ($scope) => _attrs_script($scope, "#div/0"));
const $input = /*@__PURE__*/ _const("input", ($scope) => {
	_attrs($scope, "#div/0", $scope.input);
	$input__script($scope);
});
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template, " b", 0, $input);
