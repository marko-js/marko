// template.marko
const $template = "<html><head><title>t</title></head><body><!></body></html>";
const $walks = " DbD%m";
const $await_content__theme = /*@__PURE__*/ _closure_get("theme/3", ($scope) => _text($scope["#text/1"], $scope._.theme), 0, "__tests__/template.marko/subscribe/theme#1");
const $await_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$theme($scope._, $scope.label);
}));
const $await_content__setup = ($scope) => {
	$await_content__theme($scope);
	$await_content__setup__script($scope);
};
const $await_content__label = /*@__PURE__*/ _const("label");
const $await_content__$params = $await_content__label;
const $theme__closure = /*@__PURE__*/ _closure($await_content__theme);
const $theme = /*@__PURE__*/ _let("theme/2", ($scope) => {
	_attr_class($scope["#html/0"], $scope.theme);
	$theme__closure($scope);
});
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<button> </button>", " D ", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
function $setup($scope) {
	$await_content($scope);
	$theme($scope, "light");
	$await_promise($scope, resolveAfter("dark", 1));
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
