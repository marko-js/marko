// tags/wrap.marko
const $template = "<div><!></div>";
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content(0);

// template.marko
const $wrap_content__input_v__script = _script_patch(_filled_id("a10 ^^d"), ($scope) => console.log("content", $scope._._.d));
const $wrap_content__input_v = /*@__PURE__*/ _closure_get_setup("a11", 8, $wrap_content__input_v__script, ($scope) => $scope._._, "a16", 3);
const $wrap_content__setup = ($scope) => {
	$wrap_content__input_v($scope);
	$wrap_content__w($scope);
};
const $wrap_content__w = /*@__PURE__*/ _closure_get_setup("a12", 13, ($scope) => _text($scope.a, $scope._.e));
const $wrap_content = /*@__PURE__*/ _content$1("a9", "<s> </s>", "D ", $wrap_content__setup);
const $for_content__input_v__OR__x__script = _script_patch(_filled_id("a7 ^^d c"), ($scope) => console.log("for", $scope.c, $scope._._.d));
const $for_content__input_v__OR__x = /*@__PURE__*/ _or_setup("a22", 3, $for_content__input_v__OR__x__script);
const $for_content__input_v = /*@__PURE__*/ _closure_get_setup("a8", 8, $for_content__input_v__OR__x, ($scope) => $scope._._, "a16", 2);
const $for_content__setup = $for_content__input_v;
const $for_content__$params = /* @__PURE__ */ _const(2, ($scope) => {
	_text($scope.a, $scope.c);
	$for_content__input_v__OR__x($scope);
});
const $if_content__input_v__script = _script_patch(_filled_id("a5 ^^d"), ($scope) => console.log("if", $scope._._.d));
const $if_content__input_v = /*@__PURE__*/ _closure_get_setup("a6", 8, $if_content__input_v__script, ($scope) => $scope._._, "a16", 1);
const $if_content__setup = ($scope) => {
	$if_content__input_v($scope);
	$if_content__w._($scope);
};
const $if_content__w = /*@__PURE__*/ _register("a20", /*@__PURE__*/ _if_closure(1, 0, ($scope) => _text($scope.a, $scope._.e)));
const $catch_content__w__closure = /*@__PURE__*/ _closure($wrap_content__w);
const $catch_content__w = /*@__PURE__*/ _const(4, ($scope) => {
	$if_content__w($scope);
	$catch_content__w__closure($scope);
});
const $catch_content__input_v__script = _script_patch(_filled_id("a1 ^d"), ($scope) => console.log("catch", $scope._.d));
const $catch_content__input_v = /*@__PURE__*/ _closure_get_setup("a2", 8, ($scope) => {
	$catch_content__w($scope, $scope._.d * 10);
	$catch_content__input_v__script($scope);
}, 0, "a16", 0);
const $catch_content__setup__$global_label = /*@__PURE__*/ _fill_global("a15", ($scope) => _text($scope.a, $scope.$.label), "label");
const $catch_content__setup = ($scope) => {
	$catch_content__input_v($scope);
	$catch_content__input_show($scope);
	$catch_content__input_items($scope);
	$input_content_direct($scope.d, $wrap_content($scope));
	$catch_content__setup__$global_label($scope);
};
const $catch_content__if = /*@__PURE__*/ _if(1, "<i> </i>", "D ", $if_content__setup);
const $catch_content__input_show = /*@__PURE__*/ _closure_get_setup("a3", 9, ($scope) => $catch_content__if($scope, $scope._.e ? 0 : 1), 0, "a17", 0);
const $catch_content__for = /*@__PURE__*/ _for_of_unkeyed(2, "<u> </u>", "D ", $for_content__setup, $for_content__$params);
const $catch_content__input_items = /*@__PURE__*/ _closure_get_setup("a4", 10, ($scope) => $catch_content__for($scope, [$scope._.f]), 0, "a18", 0);
const $catch_content = _content$1("a0", /*@__PURE__*/ ((_w0) => `<b> </b><!><!>${_w0}`)($template), /*@__PURE__*/ ((_w0) => `D l%b%b/${_w0}&`)("D%l"), $catch_content__setup);
