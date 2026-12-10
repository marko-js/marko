// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><!><button class=toggle>toggle</button><button class=color>color</button><button class=cls>cls</button></main></body></html>";
const $walks = "DbE%b b b n";
_script("__tests__/template.marko_0_#portal_resume#4/portal", ($scope) => {
	if ($scope.open) _portal_seed($scope, 0, _portal_el("html"), (e) => e.classList.remove("dark"));
	if ($scope.color) _portal_seed($scope, 1, _portal_el("html"), (e) => e.style.removeProperty("--brand"));
	if ($scope.open && "on") _portal_seed($scope, 2, _portal_el("html"), (e) => e.removeAttribute("data-mode"));
});
_script("__tests__/template.marko_1_#portal_resume#0/portal", ($scope) => {
	_portal_seed($scope, 0, _portal_el("body"), (e) => e.classList.remove("modal-open"));
});
_script("__tests__/template.marko_1_#portal_resume#1/portal", ($scope) => {
	_portal_class_resume($scope, 1, _portal_el("body"), $scope._.cls);
});
const $if_content__cls = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _portal_class($scope, 1, _portal_el("body"), $scope._.cls));
const $if_content__setup = ($scope) => {
	$if_content__cls._($scope);
	_portal_class_item($scope, 0, _portal_el("body"), "modal-open", 1);
};
const $if = /*@__PURE__*/ _if("#text/0", 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _let("open/5", ($scope) => {
	_portal_class_item($scope, 0, _portal_el("html"), "dark", $scope.open);
	_portal_attr($scope, 2, _portal_el("html"), "data-mode", $scope.open && "on");
	$if($scope, $scope.open ? 0 : 1);
});
const $color = /*@__PURE__*/ _let("color/6", ($scope) => _portal_style_item($scope, 1, _portal_el("html"), "--brand", $scope.color));
const $cls = /*@__PURE__*/ _let("cls/7", $if_content__cls);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/1"], "click", function() {
		$open($scope, !$scope.open);
	});
	_on($scope["#button/2"], "click", function() {
		$color($scope, $scope.color === "red" ? "blue" : "red");
	});
	_on($scope["#button/3"], "click", function() {
		$cls($scope, $scope.cls === "extra" ? "other" : "extra");
	});
});
function $setup($scope) {
	$open($scope, true);
	$color($scope, "red");
	$cls($scope, "extra");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
