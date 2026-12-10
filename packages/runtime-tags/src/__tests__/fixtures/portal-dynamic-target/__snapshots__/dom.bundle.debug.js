// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><div id=a></div><div id=b></div><button class=move>move</button></body></html>";
const $walks = "DbDc m";
_script("__tests__/template.marko_0_#portal_resume#1/portal", ($scope) => {
	_portal_seed($scope, 0, _portal_el($scope.target, 1), (e) => e.classList.remove("active"));
	if ("yes") _portal_seed($scope, 1, _portal_el($scope.target, 1), (e) => e.removeAttribute("data-slot"));
});
const $portal_content__count = /*@__PURE__*/ _closure_get("count/5", ($scope) => _text($scope["#text/1"], $scope._.count), 0, "__tests__/template.marko_1_count#0:4/subscribe");
const $portal_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope._, +$scope._.count + 1);
}));
const $portal_content__setup = ($scope) => {
	$portal_content__count($scope);
	$portal_content__setup__script($scope);
};
const $portal = /*@__PURE__*/ _portal("#portal/2", "<button class=inc> </button>", " D ", $portal_content__setup);
const $target = /*@__PURE__*/ _let("target/3", ($scope) => {
	_portal_class_item($scope, 0, _portal_el($scope.target, 1), "active", 1);
	_portal_attr($scope, 1, _portal_el($scope.target, 1), "data-slot", "yes");
	$portal($scope, _portal_el($scope.target, 1));
});
const $count__closure = /*@__PURE__*/ _closure($portal_content__count);
const $count = /*@__PURE__*/ _let("count/4", $count__closure);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$target($scope, $scope.target === "#a" ? "#b" : "#a");
}));
function $setup($scope) {
	$target($scope, "#a");
	$count($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
