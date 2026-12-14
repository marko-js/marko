// template.marko
const $template = "<div></div><!><button id=toggle>Toggle</button>";
const $walks = " b%b b";
function $portal_detach($scope, el) {
	el.classList.remove("ready");
}
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope["Portal:0"]);
	if (el) {
		$portal_detach($scope, el);
	}
}
_script("__tests__/template.marko_1_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $if_content__slotId = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => _portal_with($scope, `#${$scope._.slotId}`, (el) => {
	const $prev = _portal_resolve($scope["Portal:0"]);
	if ($prev !== el) {
		if ($prev) $portal_detach($scope, $prev);
		$scope["Portal:0"] = el;
		_debug_portal_class_add(el, "ready");
	}
	_portal_move($scope, "BranchScopes:#portal/1", el);
}));
const $if_content__setup = ($scope) => {
	$if_content__slotId._($scope);
	$scope["BranchScopes:#portal/1"] = $if_content__portal;
	_portal_cleanup($scope, $portal_cleanup);
};
const $if_content__portal = /*@__PURE__*/ _portal("<span class=inner>Teleported</span>");
const $slotId = /*@__PURE__*/ _const("slotId", ($scope) => _attr($scope["#div/0"], "id", $scope.slotId));
const $if = /*@__PURE__*/ _if("#text/1", 0, 0, $if_content__setup);
const $show = /*@__PURE__*/ _let("show/4", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/2"], "click", function() {
	$show($scope, !$scope.show);
}));
function $setup($scope) {
	$slotId($scope, _id($scope));
	$show($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
