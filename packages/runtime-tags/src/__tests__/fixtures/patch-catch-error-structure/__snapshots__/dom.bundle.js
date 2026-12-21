// template.marko
const $for_content__$params = ($scope, item) => _text($scope.a, item);
const $if_content__err_message = /*@__PURE__*/ _register("a7", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.f)));
const $if_content__setup = $if_content__err_message;
const $catch_content__setup = _script("a3", ($scope) => console.log("mounted"));
const $catch_content__if = /*@__PURE__*/ _if(0, "<b>missing <!></b>", "Db%", $if_content__setup, "<i>failed</i>");
const $catch_content__for = /*@__PURE__*/ _for_of_unkeyed(1, "<span> </span>", "D ", 0, $for_content__$params);
const $catch_content__$params = ($scope, err) => {
	$catch_content__if($scope, err?.status === 404 ? 0 : 1);
	$catch_content__err_message($scope, err?.message);
	$catch_content__for($scope, [err?.items]);
};
const $catch_content__err_message = /*@__PURE__*/ _const(5, $if_content__err_message);
const $catch_content = _content$1("a2", "<!><!><!><!>", "b%b%", $catch_content__setup, $catch_content__$params);
const $count = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(6, ($scope) => _text($scope.c, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.g + 1);
}));
