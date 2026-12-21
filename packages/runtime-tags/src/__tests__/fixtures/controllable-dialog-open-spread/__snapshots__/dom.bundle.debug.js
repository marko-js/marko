// tags/my-dialog.marko
const $template$1 = "<dialog></dialog>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $input__script = _script("__tests__/tags/my-dialog.marko/effect/input#0", ($scope) => _attrs_script($scope, "#dialog/0"));
const $input = /*@__PURE__*/ _const("input", ($scope) => {
	_attrs_content($scope, "#dialog/0", $scope.input, _controllable_open);
	$input__script($scope);
});
var my_dialog_default = /*@__PURE__*/ _template("__tests__/tags/my-dialog.marko", $template$1, " b", 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<span> </span>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&D l`)(" b");
const $open = /*@__PURE__*/ _let("open/2", ($scope) => {
	$input($scope["#childScope/0"], {
		open: $scope.open,
		openChange: $openChange($scope)
	});
	_text($scope["#text/1"], String($scope.open));
});
function $setup($scope) {
	$open($scope, true);
}
const $openChange = ($scope) => (_new_open) => $open($scope, _new_open);
_resumed["__tests__/template.marko/fn/$openChange#0"] = $openChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
