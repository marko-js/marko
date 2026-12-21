// template.marko
const $for_content__setup__$global_label = /*@__PURE__*/ _fill_global_for("a7", 1, ($scope) => _text($scope.b, $scope.$.label), "label");
const $for_content__setup = ($scope) => {
	_text($scope.a, $scope.M);
	$for_content__setup__$global_label($scope);
};
const $catch_content__for = /*@__PURE__*/ _for_until_unkeyed(1, "<i><!>:<!></i>", "D%c%", $for_content__setup);
const $catch_content__input_n = /*@__PURE__*/ _closure_get_setup("a2", 5, ($scope) => $catch_content__for($scope, [$scope._.d]), 0, "a4", 0);
const $catch_content__setup = $catch_content__input_n;
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a1", "<b> </b><!><!>", "D l%", $catch_content__setup, $catch_content__$params);
const $setup__script = _script("a0", ($scope) => document.body.dataset.ready = "1");
