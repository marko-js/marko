// template.marko
const $load_Second_trigger = /*@__PURE__*/ _load_trigger("_b", /*@__PURE__*/ _load_event_trigger("click", "#load"));
let $load_First_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:first.marko.setup.mjs"));
let $load_Second_setup = /*@__PURE__*/ _load_setup(/*@__PURE__*/ $load_Second_trigger(($_) => import("./v:second.marko.setup.mjs")));
const $if_content__setup = ($scope) => {
	$load_First_setup($scope, $scope.b, $scope.a);
	$load_Second_setup($scope, $scope.d, $scope.c);
};
const $placeholder_content = _content("c1", "<em>loading</em>");
const $try_content__if = /*@__PURE__*/ _if(0, "<!><!><!><!>", "b%/&b%/&", $if_content__setup);
const $try_content__show = /*@__PURE__*/ _closure_get(3, ($scope) => $try_content__if($scope, $scope._.c ? 0 : 1), 0, "c0");
const $show = /*@__PURE__*/ _let(2, /* @__PURE__ */ _closure($try_content__show));
const $setup__script = _script("c2", ($scope) => _on($scope.a, "click", function() {
	$show($scope, true);
}));

// first.marko
const $template = "<span class=first>first</span>";
const $setup = ($_) => {};

// v:first.marko.setup.js
const _ = [
	$template,
	"b",
	$setup
];

// second.marko
const $template = "<span class=second>second</span>";
const $setup = ($_) => {};

// v:second.marko.setup.js
const _ = [
	$template,
	"b",
	$setup
];
