// template.marko
const $Btn_content__walks = " b";
const $Btn_content__template = "<button>press</button>";
const $template = /*@__PURE__*/ ((_w0) => `<div></div>${_w0}`)($Btn_content__template);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($Btn_content__walks);
function show(getEl) {
	getEl().textContent = "pressed";
}
const $Btn_content__input__script = _script("__tests__/template.marko/effect/input#2", ($scope) => _attrs_script($scope, "#button/0"));
const $Btn_content__input = /*@__PURE__*/ _const("input", ($scope) => {
	_attrs($scope, "#button/0", $scope.input);
	$Btn_content__input__script($scope);
});
const $Btn_content__$params = ($scope, $params2) => $Btn_content__input($scope, $params2[0]);
const $el_getter = /*@__PURE__*/ _el("#div/0");
function $setup($scope) {
	$Btn_content__input($scope["#childScope/1"], { onClick: $onClick($scope) });
}
const $onClick = ($scope) => function() {
	show($el_getter($scope));
};
_resumed["__tests__/template.marko/fn/$onClick#0"] = $onClick;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
