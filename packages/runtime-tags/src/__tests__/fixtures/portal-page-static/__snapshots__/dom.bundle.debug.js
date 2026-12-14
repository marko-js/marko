// template.marko
const $template = "<html><head><title>Portal</title></head><body><button> </button></body></html>";
const $walks = "DbD D n";
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("ready");
}
const $count = /*@__PURE__*/ _let("count/4", ($scope) => _text($scope["#text/1"], $scope.count));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_class_add(document.body, "ready");
	$portal($scope, document.body);
	$count($scope, 0);
	$setup__script($scope);
}
const $portal = /*@__PURE__*/ _portal("<span>Static</span>");
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
