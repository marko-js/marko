// template.marko
const $template = "<button id=go>toggle</button><div id=target></div>";
const $walks = " c";
function $portal_cleanup($scope) {
	const el = document.body;
	const $mask = $scope["Portal:0"];
	if ($mask) {
		if ($mask & 1) el.classList.remove("active");
		if ($mask & 2) el.style.removeProperty("--flag");
		if ($mask & 4) el.removeAttribute("data-mode");
	}
}
function $portal_cleanup2($scope) {
	const el = document.body;
	const $mask2 = $scope["Portal:1"];
	if ($mask2) {
		if ($mask2 & 1) el.classList.remove("active");
		if ($mask2 & 2) el.style.removeProperty("--flag");
		if ($mask2 & 4) el.removeAttribute("data-mode");
	}
}
function $portal_cleanup3($scope) {
	const el = _portal_resolve($scope["Portal:4"]);
	if (el) {
		if ($scope["Portal:3"] & 1) el.classList.remove("enabled");
		_portal_style_cleanup($scope, 2, el);
	}
}
function $portal_cleanup4($scope) {
	const el = _portal_resolve($scope["Portal:7"]);
	if (el) {
		_portal_class_cleanup($scope, 5, el);
		_portal_style_cleanup($scope, 6, el);
	}
}
const $open = /*@__PURE__*/ _let("open/5", ($scope) => {
	_portal_class_item($scope, 0, 1, document.body, "active", $scope.open);
	_portal_style_item($scope, 0, 2, document.body, "--flag", $scope.open && 1);
	_portal_attr($scope, 0, 4, document.body, "data-mode", $scope.open && "first");
	_portal_class_item($scope, 1, 1, document.body, "active", !$scope.open);
	_portal_style_item($scope, 1, 2, document.body, "--flag", !$scope.open && 2);
	_portal_attr($scope, 1, 4, document.body, "data-mode", !$scope.open && "second");
	_portal_with($scope, "#target", (el) => _portal_class_item($scope, 3, 1, el, "enabled", $scope.open), 4);
	_portal_with($scope, "#target", (el) => _portal_style($scope, 2, el, $scope.open ? "--mode:on" : ""), 4);
	_portal_with($scope, "#target", (el) => _portal_class($scope, 5, el, $scope.open ? "" : "enabled"), 7);
	_portal_with($scope, "#target", (el) => _portal_style($scope, 6, el, $scope.open ? "" : "--mode:off"), 7);
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup2);
	_portal_with($scope, "#target", (el) => _portal_cleanup($scope, $portal_cleanup3), 4);
	_portal_with($scope, "#target", (el) => _portal_cleanup($scope, $portal_cleanup4), 7);
	$open($scope, false);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " c", $setup);
