// template.marko
const $for_content__setup = /* @__PURE__ */ _for_closure(0, /* @__PURE__ */ _fill_global_for("a5", 0, /*@__PURE__*/ _global_or(1, ($scope) => _text($scope.a, $scope.$.brand + $scope._.b)), "brand"), 5);
const $catch_content__unit = /*@__PURE__*/ _const(1);
const $catch_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<em> </em>", "D ", $for_content__setup);
const $catch_content__setup = ($scope) => {
	$catch_content__unit($scope, "km");
	$catch_content__for($scope, [[1, 2]]);
};
const $catch_content = _content$1("a2", "<!><!><!>", "b%", $catch_content__setup);
const $setup__script = _script("a0", ($scope) => document.body.dataset.ready = "1");
