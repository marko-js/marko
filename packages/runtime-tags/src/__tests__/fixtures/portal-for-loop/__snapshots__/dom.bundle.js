// template.marko
function $portal_cleanup($scope) {
	const el = _portal_query("#list");
	if (el) {
		const $mask = $scope.S1;
		if ($mask) {
			if ($mask & 1) el.removeAttribute("data-first");
			$scope.S1 = 0;
		}
		_portal_class_cleanup($scope, 0, el);
	}
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $portal_content__item_name = /*@__PURE__*/ _closure_get(6, ($scope) => _text($scope.a, $scope._.f), 0, "a1");
const $for_content__portal = /*@__PURE__*/ _portal(1, "<div class=row> </div>", "D ", $portal_content__item_name);
const $for_content__setup = ($scope) => {
	_portal_cleanup($scope, $portal_cleanup);
	_portal_with($scope, "#list", (el) => $for_content__portal($scope, el));
	_portal_with($scope, "#list", (el) => _portal_attr($scope, 1, 1, el, "data-first", $scope.M === 1 && "yes"));
	_portal_with($scope, "#list", (el) => _portal_class($scope, 0, el, `item-${$scope.M}`));
};
const $for_content__$params = ($scope, item) => $for_content__item_name($scope, item?.name);
const $for_content__item_name = /*@__PURE__*/ _const(5, /* @__PURE__ */ _closure($portal_content__item_name));
const $for = /*@__PURE__*/ _for_of(0, 0, 0, $for_content__setup, $for_content__$params);
const $items = /*@__PURE__*/ _let(3, ($scope) => $for($scope, [$scope.d, (i) => i.id]));
const $setup__script = _script("a2", ($scope) => {
	_on($scope.b, "click", function() {
		$items($scope, [...$scope.d, {
			id: 3,
			name: "Three"
		}]);
	});
	_on($scope.c, "click", function() {
		$items($scope, $scope.d.slice(1));
	});
});
