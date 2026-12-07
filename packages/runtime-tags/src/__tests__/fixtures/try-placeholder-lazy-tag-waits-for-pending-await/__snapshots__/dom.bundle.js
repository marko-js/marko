// template.marko
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_value = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_value.mjs"));
const $if_content__settled = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $load_Child_tag_input_value($scope.b, $scope._.c));
const $if_content__setup = ($scope) => {
	$if_content__settled._($scope);
	$load_Child_setup($scope, $scope.b, $scope.a);
};
const $placeholder_content = _content("b2", "<em>loading</em>");
const $await_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%/&", $if_content__setup);
const $await_content__show = /*@__PURE__*/ _closure_get(7, ($scope) => $await_content__if($scope, $scope._._.e ? 0 : 1), ($scope) => $scope._._, "b0");
const $await_content__$params = /* @__PURE__ */ _const(2, $if_content__settled);
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__value = /*@__PURE__*/ _closure_get(8, ($scope) => $try_content__await_promise($scope, $scope._.f), 0, "b1");
const $show = /*@__PURE__*/ _let(4, /* @__PURE__ */ _closure($await_content__show));
const $value = /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($try_content__value));
const $resolve = /*@__PURE__*/ _let(6);
const $setup__script = _script("b3", ($scope) => {
	_on($scope.a, "click", function() {
		$show($scope, true);
	});
	_on($scope.b, "click", function() {
		$value($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope.c, "click", function() {
		$scope.g(2);
	});
});

// child.marko
const $template = "<span class=child><!>/<!></span>";
const $walks = "D%c%l";
const $setup = ($_) => {};
const $initial = /*@__PURE__*/ _let(5, ($scope) => _text($scope.b, $scope.f));
const $input_value = ($scope, input_value) => {
	_text($scope.a, input_value);
	$initial($scope, input_value);
};

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
