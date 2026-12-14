// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><div></div><button id=toggle>toggle</button></body></html>";
const $walks = "DbD b m";
function $portal_detach($scope, el) {
	const $mask = $scope["Portal:0"];
	if ($mask) {
		if ($mask & 1) el.classList.remove("open");
		$scope["Portal:0"] = 0;
	}
}
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope["Portal:1"]);
	if (el) {
		$portal_detach($scope, el);
	}
}
const $open__OR__$portal_target = /*@__PURE__*/ _or(7, ($scope) => _portal_with($scope, $scope.$portal_target, (el) => {
	const $prev = _portal_resolve($scope["Portal:1"]);
	if ($prev !== el) {
		if ($prev) $portal_detach($scope, $prev);
		$scope["Portal:1"] = el;
	}
	_portal_class_item($scope, 0, 1, el, "open", $scope.open);
}));
const $portal_target2 = /*@__PURE__*/ _const("$portal_target", ($scope) => {
	_portal_with($scope, $scope.$portal_target, (el) => _portal_move($scope, "BranchScopes:#portal/3", el));
	$open__OR__$portal_target($scope);
});
const $slotId = ($scope, slotId) => {
	_attr($scope["#div/0"], "id", slotId);
	$portal_target2($scope, `#${slotId}`);
};
const $open = /*@__PURE__*/ _let("open/5", $open__OR__$portal_target);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$scope["BranchScopes:#portal/3"] = $portal;
	_portal_cleanup($scope, $portal_cleanup);
	$slotId($scope, _id($scope));
	$open($scope, false);
	$setup__script($scope);
}
const $portal = /*@__PURE__*/ _portal("<span class=teleported>Static</span>");
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
