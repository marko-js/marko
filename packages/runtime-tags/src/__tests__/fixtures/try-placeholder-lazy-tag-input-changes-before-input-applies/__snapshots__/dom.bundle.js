// template.marko
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_value = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_value.mjs"));
const $placeholder_content = _content("b2", "<em>loading</em>");
const $if_content2__setup = ($scope) => {
	$load_Child_setup($scope, $scope.b, $scope.a);
	$load_Child_tag_input_value($scope.b, 0);
};
const $if_content__count = /*@__PURE__*/ _closure_get(9, ($scope) => $load_Child_tag_input_value($scope.b, $scope._._.h), ($scope) => $scope._._, "b0");
const $if_content__setup = ($scope) => {
	$if_content__count($scope);
	$load_Child_setup($scope, $scope.b, $scope.a);
};
const $try_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%/&", $if_content__setup);
const $try_content__show = /*@__PURE__*/ _closure_get(8, ($scope) => $try_content__if($scope, $scope._.g ? 0 : 1), 0, "b1");
const $if = /*@__PURE__*/ _if(3, "<!><!><!>", "b%/&", $if_content2__setup);
const $first = /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $show = /*@__PURE__*/ _let(6, /* @__PURE__ */ _closure($try_content__show));
const $count = /*@__PURE__*/ _let(7, /* @__PURE__ */ _closure($if_content__count));
const $setup__script = _script("b3", ($scope) => {
	_on($scope.a, "click", function() {
		$first($scope, true);
	});
	_on($scope.b, "click", function() {
		$show($scope, true);
	});
	_on($scope.c, "click", function() {
		$count($scope, +$scope.h + 1);
	});
});

// child.marko
const $template = "<span class=child><!>/<!></span><span class=applied> </span>";
const $walks = "D%c%lD l";
const $setup = ($_) => {};
const applied = [];
function apply(value) {
	applied.push(value);
	return applied.join();
}
const $initial = /*@__PURE__*/ _let(6, ($scope) => _text($scope.b, $scope.g));
const $input_value = ($scope, input_value) => {
	_text($scope.a, input_value);
	_text($scope.c, apply(input_value));
	$initial($scope, input_value);
};

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
