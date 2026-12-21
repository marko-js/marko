// template.marko
const $await_content__others = ($scope, others) => _text($scope.b, Object.keys(others).length);
const $await_content__x = ($scope, x) => {
	$await_content__others($scope, (({ name, ...others }) => others)(x));
	_text($scope.a, x.name);
};
const $await_content__$params = $await_content__x;
const $await_promise = /*@__PURE__*/ _await_promise(1, $await_content__$params);
const $p = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, ($scope) => $await_promise($scope, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve({
		name: "swapped",
		items: ["k"]
	}));
}));
