// template.marko
const $Show_content__fn__script = _script_patch(_filled_id("a2 d"), ($scope) => _on($scope.a, "click", $scope.d));
const $Show_content__fn = /*@__PURE__*/ _const(3, $Show_content__fn__script);
const $Show_content__$params = ($scope, $params2) => $Show_content__fn($scope, $params2[0].fn);
const $Show_content = _content$1("a1", "<button>call</button>", " ", 0, $Show_content__$params);
const $fn = ($scope) => () => {
	document.title = $scope.f;
};
_resumed[_filled_id("a0 f")] = $fn;
