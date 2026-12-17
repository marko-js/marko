// template.marko
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_label = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_label.mjs"));
let $load_Child_tag_input_shared = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_shared.mjs"));
const $await_content2__$params = ($scope, value) => _text($scope.a, value);
const $placeholder_content = _content("b1", "loading");
const $try_content__shared = /*@__PURE__*/ _closure_get(9, ($scope) => $load_Child_tag_input_shared($scope.b, $scope._._.g), ($scope) => $scope._._);
const $try_content__setup = ($scope) => {
	$try_content__shared($scope);
	$try_content__tick($scope);
	$load_Child_setup($scope, $scope.b, $scope.a);
	$load_Child_tag_input_label($scope.b, "held");
	$await_content2($scope);
};
const $await_content2 = /*@__PURE__*/ _await_content(2, " ", " ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(2, $await_content2__$params);
const $try_content__tick = /*@__PURE__*/ _closure_get(10, ($scope) => $try_content__await_promise($scope, $scope._._.h ? new Promise(() => {}) : resolveAfter("done", 2)), ($scope) => $scope._._, "b0");
const $if_content__setup = /* @__PURE__ */ _try(0, "<!><!><!><!>", "b%/&b%", $try_content__setup, $placeholder_content);
const $tick = /*@__PURE__*/ _let(7, /* @__PURE__ */ _closure($try_content__tick));
const $if = /*@__PURE__*/ _if(4, "<!><!><!>", "b%", $if_content__setup);
const $show = /*@__PURE__*/ _let(8, ($scope) => $if($scope, $scope.i ? 0 : 1));
const $setup__script = _script("b2", ($scope) => {
	_on($scope.c, "click", function() {
		$tick($scope, +$scope.h + 1);
	});
	_on($scope.d, "click", function() {
		$show($scope, false);
	});
});

// child.marko
const $template = "<button><!>:<!></button>";
const $walks = " D%c%l";
const $shared = /*@__PURE__*/ _let(7);
const $input_shared = $shared;
const $count = /*@__PURE__*/ _let(8, ($scope) => _text($scope.c, $scope.i));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, $scope.i + $scope.h[$scope.g]);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_label = /*@__PURE__*/ _const(6, ($scope) => {
	_attr_class($scope.a, $scope.g);
	_text($scope.b, $scope.g);
});

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
