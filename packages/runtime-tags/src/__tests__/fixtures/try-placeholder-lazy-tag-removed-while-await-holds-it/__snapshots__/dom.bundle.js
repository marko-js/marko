// template.marko
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_value = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_value.mjs"));
const $if_content2__settled = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $load_Child_tag_input_value($scope.b, $scope._.c));
const $if_content2__setup = ($scope) => {
	$if_content2__settled._($scope);
	$load_Child_setup($scope, $scope.b, $scope.a);
};
const $placeholder_content = _content("b3", "<em>loading</em>");
const $await_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%/&", $if_content2__setup);
const $await_content__show = /*@__PURE__*/ _closure_get(8, ($scope) => $await_content__if($scope, $scope._._._.f ? 0 : 1), ($scope) => $scope._._._, "b0");
const $await_content__setup = $await_content__show;
const $await_content__$params = /* @__PURE__ */ _const(2, $if_content2__settled);
const $await_content = /*@__PURE__*/ _await_content(0, "<!><!><!>", "b%", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $if_content__value = /*@__PURE__*/ _closure_get(9, ($scope) => $if_content__await_promise($scope, $scope._._.g), ($scope) => $scope._._, "b1");
const $if_content__setup = ($scope) => {
	$if_content__value($scope);
	$await_content($scope);
};
const $try_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__setup);
const $try_content__on = /*@__PURE__*/ _closure_get(7, ($scope) => $try_content__if($scope, $scope._.e ? 0 : 1), 0, "b2");
const $on = /*@__PURE__*/ _let(4, /* @__PURE__ */ _closure($try_content__on));
const $show = /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($await_content__show));
const $value = /*@__PURE__*/ _let(6, /* @__PURE__ */ _closure($if_content__value));
const $setup__script = _script("b4", ($scope) => {
	_on($scope.a, "click", function() {
		$on($scope, false);
	});
	_on($scope.b, "click", function() {
		$show($scope, true);
	});
	_on($scope.c, "click", function() {
		$value($scope, new Promise(() => {}));
	});
});

// child.marko
const $template = "<span class=child> </span>";
const $setup = ($_) => {};
const $input_value = ($scope, input_value) => _text($scope.a, input_value);

// v:child.marko.setup.js
const _ = [
	$template,
	"D l",
	$setup
];
