// tags/wrap.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "D%l", 0, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $try_content__input_fail__OR__input_msg = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_fail+input_msg#24", 1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom() : $scope._.input_msg));
const $try_content__input_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_fail#13", "input_fail/11", $try_content__input_fail__OR__input_msg);
const $try_content__setup = ($scope) => {
	$try_content__input_fail($scope);
	$try_content__input_msg($scope);
};
const $try_content__input_msg = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_msg#14", "input_msg/12", $try_content__input_fail__OR__input_msg);
const $wrap_content__input_v__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_v#10 ^^input_v"), ($scope) => console.log("content", $scope._._.input_v));
const $wrap_content__input_v = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_v#11", "input_v/8", $wrap_content__input_v__script, ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_v#16", 3);
const $wrap_content__setup = ($scope) => {
	$wrap_content__input_v($scope);
	$wrap_content__w($scope);
};
const $wrap_content__w = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/w#12", "w/13", ($scope) => _text($scope["#text/0"], $scope._.w));
const $wrap_content = /*@__PURE__*/ _content("__tests__/template.marko/content#9", "<s> </s>", "D ", $wrap_content__setup);
const $for_content__input_v__OR__x__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_v+x#7 ^^input_v x"), ($scope) => console.log("for", $scope.x, $scope._._.input_v));
const $for_content__input_v__OR__x = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_v+x#22", 3, $for_content__input_v__OR__x__script);
const $for_content__input_v = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_v#8", "input_v/8", $for_content__input_v__OR__x, ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_v#16", 2);
const $for_content__setup = $for_content__input_v;
const $for_content__x = /*@__PURE__*/ _const("x", ($scope) => {
	_text($scope["#text/0"], $scope.x);
	$for_content__input_v__OR__x($scope);
});
const $for_content__$params = $for_content__x;
const $if_content__input_v__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_v#5 ^^input_v"), ($scope) => console.log("if", $scope._._.input_v));
const $if_content__input_v = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_v#6", "input_v/8", $if_content__input_v__script, ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_v#16", 1);
const $if_content__setup = ($scope) => {
	$if_content__input_v($scope);
	$if_content__w._($scope);
};
const $if_content__w = /*@__PURE__*/ _register("__tests__/template.marko/setup/w#20", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => _text($scope["#text/0"], $scope._.w)));
const $catch_content__w__closure = /*@__PURE__*/ _closure($wrap_content__w);
const $catch_content__w = /*@__PURE__*/ _const("w", ($scope) => {
	$if_content__w($scope);
	$catch_content__w__closure($scope);
});
const $catch_content__input_v__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_v#1 ^input_v"), ($scope) => console.log("catch", $scope._.input_v));
const $catch_content__input_v = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_v#2", "input_v/8", ($scope) => {
	$catch_content__w($scope, $scope._.input_v * 10);
	$catch_content__input_v__script($scope);
}, 0, "__tests__/template.marko/subscribers/input_v#16", 0);
const $catch_content__setup__$global_label = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_label#15", ($scope) => _text($scope["#text/0"], $scope.$global.label), "label");
const $catch_content__setup = ($scope) => {
	$catch_content__input_v($scope);
	$catch_content__input_show($scope);
	$catch_content__input_items($scope);
	$input_content_direct($scope["#childScope/3"], $wrap_content($scope));
	$catch_content__setup__$global_label($scope);
};
const $catch_content__if = /*@__PURE__*/ _if("#text/1", "<i> </i>", "D ", $if_content__setup);
const $catch_content__input_show = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_show#3", "input_show/9", ($scope) => $catch_content__if($scope, $scope._.input_show ? 0 : 1), 0, "__tests__/template.marko/subscribers/input_show#17", 0);
const $catch_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/2", "<u> </u>", "D ", $for_content__setup, $for_content__$params);
const $catch_content__input_items = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_items#4", "input_items/10", ($scope) => $catch_content__for($scope, [$scope._.input_items]), 0, "__tests__/template.marko/subscribers/input_items#18", 0);
const $catch_content = _content_resume("__tests__/template.marko/content#0", /*@__PURE__*/ ((_w0) => `<b> </b><!><!>${_w0}`)($template$1), /*@__PURE__*/ ((_w0) => `D l%b%b/${_w0}&`)("D%l"), $catch_content__setup);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_v($scope, input.v);
	$input_show($scope, input.show);
	$input_items($scope, input.items);
	$input_fail($scope, input.fail);
	$input_msg($scope, input.msg);
};
const $input_v__closure = /*@__PURE__*/ _closure($catch_content__input_v, $if_content__input_v, $for_content__input_v, $wrap_content__input_v);
const $input_v = /*@__PURE__*/ _const("input_v", $input_v__closure);
const $input_show__closure = /*@__PURE__*/ _closure($catch_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
const $input_items__closure = /*@__PURE__*/ _closure($catch_content__input_items);
const $input_items = /*@__PURE__*/ _const("input_items", $input_items__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
const $input_msg__closure = /*@__PURE__*/ _closure($try_content__input_msg);
const $input_msg = /*@__PURE__*/ _const("input_msg", $input_msg__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
