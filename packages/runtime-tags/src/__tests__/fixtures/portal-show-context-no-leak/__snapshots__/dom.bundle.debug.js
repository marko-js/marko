// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><!></body></html>";
const $walks = "DbD%m";
function $portal_cleanup($scope) {
	const el = document.body;
	if ($scope["Portal:0"] & 1) el.classList.remove("dark");
}
_script("__tests__/template.marko_0_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $if_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope._, false);
}));
const $if_content__setup = $if_content__setup__script;
const $if = /*@__PURE__*/ _if("#text/0", "<!><button id=close>close</button><!>", "b ", $if_content__setup);
const $open = /*@__PURE__*/ _let("open/2", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $dark = /*@__PURE__*/ _let("dark/3", ($scope) => _portal_class_item($scope, 0, 1, document.body, "dark", $scope.dark));
function $setup($scope) {
	_portal_cleanup($scope, $portal_cleanup);
	$open($scope, true);
	$dark($scope, true);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
