// template.marko
const $if_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	for (const div of $for_content__el_getter($scope._)) div.textContent = $for_content__format_getter($scope._)();
}));
const $for_content__el_getter = /*@__PURE__*/ _hoist(1);
const $for_content__format_getter = /*@__PURE__*/ _hoist(4);
const $format = ($scope) => () => $scope.d.toUpperCase();
_resumed.a0 = $format;
