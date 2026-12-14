// template.marko
const $template = "<button id=swap>Swap</button>";
const $walks = " b";
function $portal_cleanup($scope) {
	const el = document.body;
	_portal_class_cleanup($scope, 0, el);
	_portal_style_cleanup($scope, 1, el);
}
const $cls = /*@__PURE__*/ _let("cls/2", ($scope) => _portal_class($scope, 0, document.body, $scope.cls));
const $sty = /*@__PURE__*/ _let("sty/3", ($scope) => _portal_style($scope, 1, document.body, $scope.sty));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$cls($scope, "other");
	$sty($scope, "background: blue");
}));
function $setup($scope) {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	$cls($scope, "extra");
	$sty($scope, "color: red");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", $setup);
