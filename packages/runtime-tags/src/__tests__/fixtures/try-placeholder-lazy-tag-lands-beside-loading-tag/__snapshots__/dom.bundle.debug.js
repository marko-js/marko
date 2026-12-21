// first.marko
const $template = "<span class=first>first</span>";
const $walks = "b";
const $setup = ($_) => {};
var first_default = /*@__PURE__*/ _template("__tests__/first.marko", $template, "b");

// second.marko
const $template = "<span class=second>second</span>";
const $walks = "b";
const $setup = ($_) => {};
var second_default = /*@__PURE__*/ _template("__tests__/second.marko", $template, "b");

// template.marko
const $template = "<button id=show>show</button><button id=load>load</button><!><!>";
const $walks = " c%c";
const $load_Second_trigger = /*@__PURE__*/ _load_trigger("ready:__tests__/second.marko", /*@__PURE__*/ _load_event_trigger("click", "#load"));
let $load_First_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:first.marko.setup.mjs"));
let $load_Second_setup = /*@__PURE__*/ _load_setup(/*@__PURE__*/ $load_Second_trigger(($_) => import("./v:second.marko.setup.mjs")));
const $if_content__setup = ($scope) => {
	$load_First_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$load_Second_setup($scope, $scope["#childScope/3"], $scope["#text/2"]);
};
const $placeholder_content = _content_resume("__tests__/template.marko/content#2", "<em>loading</em>");
const $try_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!><!>", "b%/&b%/&", $if_content__setup);
const $try_content__show = /*@__PURE__*/ _closure_get("show/3", ($scope) => $try_content__if($scope, $scope._.show ? 0 : 1), 0, "__tests__/template.marko/subscribe/show#1");
const $try_content__setup = $try_content__show;
const $show__closure = /*@__PURE__*/ _closure($try_content__show);
const $show = /*@__PURE__*/ _let("show/2", $show__closure);
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$show($scope, true);
}));
function $setup($scope) {
	$show($scope, false);
	$try($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// v:first.marko.setup.js
const _ = [
	$template,
	"b",
	$setup
];

// v:second.marko.setup.js
const _ = [
	$template,
	"b",
	$setup
];
