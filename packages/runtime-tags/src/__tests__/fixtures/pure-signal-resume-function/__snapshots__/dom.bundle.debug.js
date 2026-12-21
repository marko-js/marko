// tags/my-button.marko
const $template$1 = "<button></button>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $input__script = _script("__tests__/tags/my-button.marko/effect/input#0", ($scope) => _attrs_script($scope, "#button/0"));
const $input = /*@__PURE__*/ _const("input", ($scope) => {
	_attrs_content($scope, "#button/0", $scope.input);
	$input__script($scope);
});
var my_button_default = /*@__PURE__*/ _template("__tests__/tags/my-button.marko", $template$1, " b", 0, $input);

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b");
const $mybutton_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "Click");
const $test = /*@__PURE__*/ _const("test");
function $setup($scope) {
	$input($scope["#childScope/0"], {
		onClick: $onClick($scope),
		content: $mybutton_content($scope)
	});
	$test($scope, "foo");
}
const $onClick = ($scope) => function() {
	console.log($scope.test);
};
_resumed["__tests__/template.marko/fn/$onClick#0"] = $onClick;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
