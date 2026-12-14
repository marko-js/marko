// template.marko
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("busy");
	el.removeAttribute("data-mode");
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	el.classList.remove("busy");
	el.removeAttribute("data-mode");
}
_script("a3", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
const $if_content2__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup2);
	_attr_class_names(document.body, "busy", 1);
	_attr(document.body, "data-mode", "other");
});
const $if_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_attr_class_names(document.body, "busy", 1);
	_attr(document.body, "data-mode", "loading");
});
const $placeholder_content__if = /*@__PURE__*/ _if(0, 0, 0, $if_content__setup);
const $placeholder_content__open = /*@__PURE__*/ _closure_get(6, ($scope) => $placeholder_content__if($scope, $scope._.e ? 0 : 1), 0, "a1");
const $placeholder_content = _content("a2", "<!><!><!>", "b%", $placeholder_content__open);
const $open = /*@__PURE__*/ _let(4, /* @__PURE__ */ _closure($placeholder_content__open));
const $if = /*@__PURE__*/ _if(3, 0, 0, $if_content2__setup);
const $other = /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("a4", ($scope) => {
	_on($scope.a, "click", function() {
		$open($scope, !$scope.e);
	});
	_on($scope.b, "click", function() {
		$other($scope, true);
	});
});
