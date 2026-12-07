// template.marko
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_value = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_value.mjs"));
const $if_content2__setup = ($scope) => {
	$load_Child_setup($scope, $scope.b, $scope.a);
	$load_Child_tag_input_value($scope.b, "second");
};
const $placeholder_content = _content("b1", "<em>loading</em>");
const $if_content__setup = ($scope) => {
	$load_Child_setup($scope, $scope.b, $scope.a);
	$load_Child_tag_input_value($scope.b, "first");
};
const $try_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%/&", $if_content2__setup);
const $try_content__show = /*@__PURE__*/ _closure_get(6, ($scope) => $try_content__if($scope, $scope._.f ? 0 : 1), 0, "b0");
const $if = /*@__PURE__*/ _if(2, "<!><!><!>", "b%/&", $if_content__setup);
const $first = /*@__PURE__*/ _let(4, ($scope) => $if($scope, $scope.e ? 0 : 1));
const $show = /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($try_content__show));
const $setup__script = _script("b2", ($scope) => {
	_on($scope.a, "click", function() {
		$first($scope, true);
	});
	_on($scope.b, "click", function() {
		$show($scope, !$scope.f);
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
