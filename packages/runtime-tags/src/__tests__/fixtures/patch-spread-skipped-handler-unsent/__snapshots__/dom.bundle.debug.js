// template.marko
const $template = "<button>x</button>";
const $walks = " b";
const $attrs2__script = _script("__tests__/template.marko/effect/attrs#1", ($scope) => _attrs_script($scope, "#button/0"));
const $attrs2 = /*@__PURE__*/ _const("attrs", ($scope) => {
	_attrs_partial($scope, "#button/0", $scope.attrs, { "on-click": 1 });
	$attrs2__script($scope);
});
const $input_title = ($scope, input_title) => $attrs2($scope, {
	title: input_title,
	onClick: $attrs
});
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	console.log("static");
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_title($scope, input.title);
function $attrs() {
	console.log("spread");
}
_resumed["__tests__/template.marko/fn/$attrs#0"] = $attrs;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", $setup, $input);
