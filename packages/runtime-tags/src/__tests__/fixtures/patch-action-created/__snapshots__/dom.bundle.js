// template.marko
const $if_content__msg = /*@__PURE__*/ _fill_draft("a4", 3, ($scope) => _text($scope.c, $scope.d));
const $if_content__$pattern = _action(_let(6, ($scope) => {
	$if_content__send($scope, $scope.g[0]);
	$if_content__pending($scope, $scope.g[1]);
}), ($scope) => $scope.f, 1, "a1");
const $if_content__send__script = _script("a2", ($scope) => _on($scope.a, "click", $scope.h));
const $if_content__send = /*@__PURE__*/ _const(7, $if_content__send__script);
const $if_content__pending = /*@__PURE__*/ _const(8, ($scope) => _text($scope.b, $scope.i ? "sending" : "send"));
const $sendFn2 = ($scope) => function() {
	$if_content__msg($scope, "");
};
_resumed.a0 = $sendFn2;
