// template.marko
const $MyButton_content__walks = " c";
const $MyButton_content__template = "<button></button> ";
const $template = /*@__PURE__*/ ((_w0) => `<div id=el></div>${_w0}`)($MyButton_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($MyButton_content__walks);
const $MyButton_content2 = /*@__PURE__*/ _content("__tests__/template.marko/content#5", "Click Me");
const $MyButton_content__setup__script = _script("__tests__/template.marko/effect#4", ($scope) => _on($scope["#button/0"], "click", function() {
	document.getElementById("el").textContent += "[onClick(child)]";
	$scope.input_onClick();
}));
const $MyButton_content__setup = $MyButton_content__setup__script;
const $MyButton_content__input__script = _script("__tests__/template.marko/effect/input#3", ($scope) => _attrs_script($scope, "#button/0"));
const $MyButton_content__input = /*@__PURE__*/ _const("input", ($scope) => {
	_attrs_partial_content($scope, "#button/0", $scope.input, { "on-click": 1 });
	$MyButton_content__input_onClick($scope, $scope.input.onClick);
	$MyButton_content__input__script($scope);
});
const $MyButton_content__$params = ($scope, $params2) => $MyButton_content__input($scope, $params2[0]);
const $MyButton_content__input_onClick = /*@__PURE__*/ _const("input_onClick");
function $setup($scope) {
	$MyButton_content__setup($scope["#childScope/0"]);
	$MyButton_content__input($scope["#childScope/0"], {
		"on-click": $onclick,
		onClick: $onClick,
		content: $MyButton_content2($scope)
	});
}
function $onClick() {
	document.getElementById("el").textContent += "[onClick(parent)]";
}
function $onclick() {
	throw new Error("Should never be called.");
}
_resumed["__tests__/template.marko/fn/$onClick#1"] = $onClick;
_resumed["__tests__/template.marko/fn/$onclick#0"] = $onclick;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
