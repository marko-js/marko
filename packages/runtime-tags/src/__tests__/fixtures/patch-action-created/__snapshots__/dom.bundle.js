// template.marko
const $if_content__msg = /*@__PURE__*/ _fill_draft("a4", 3, ($scope) => _text($scope.c, $scope.d));
const $if_content__send__script = _script("a2", ($scope) => _on($scope.a, "click", $scope.g));
const $if_content__send = _action(_fill_let("a5", 6, ($scope) => {
	$if_content__send_pending($scope, $scope.g?.pending);
	$if_content__send__script($scope);
}), 6, ($scope) => $scope.f, ($_) => $if_content__send_pending, "a1");
const $if_content__send_pending = /*@__PURE__*/ _const(7, ($scope) => _text($scope.b, $scope.h ? "sending" : "send"));
const $sendFn2 = ($scope) => function() {
	$if_content__msg($scope, "");
};
_resumed.a0 = $sendFn2;
