// child.marko
const $template = "<span class=child> </span>";
const $walks = "D l";
const $setup = ($_) => {};
const $input_value = ($scope, input_value) => _text($scope["#text/0"], input_value);
const $input = ($scope, input) => $input_value($scope, input.value);
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, "D l", 0, $input);

// template.marko
const $template = "<button class=first>first</button><button class=toggle>toggle</button><!><!><!>";
const $walks = " b b%b%c";
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_value = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_value.mjs"));
const $if_content2__setup = ($scope) => {
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$load_Child_tag_input_value($scope["#childScope/1"], "second");
};
const $placeholder_content = _content_resume("__tests__/template.marko/content#2", "<em>loading</em>");
const $if_content__setup = ($scope) => {
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$load_Child_tag_input_value($scope["#childScope/1"], "first");
};
const $try_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%/&", $if_content2__setup);
const $try_content__show = /*@__PURE__*/ _closure_get("show/6", ($scope) => $try_content__if($scope, $scope._.show ? 0 : 1), 0, "__tests__/template.marko/subscribe/show#1");
const $try_content__setup = $try_content__show;
const $if = /*@__PURE__*/ _if("#text/2", "<!><!><!>", "b%/&", $if_content__setup);
const $first = /*@__PURE__*/ _let("first/4", ($scope) => $if($scope, $scope.first ? 0 : 1));
const $show__closure = /*@__PURE__*/ _closure($try_content__show);
const $show = /*@__PURE__*/ _let("show/5", $show__closure);
const $try = /*@__PURE__*/ _try("#text/3", "<b>content</b><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$first($scope, true);
	});
	_on($scope["#button/1"], "click", function() {
		$show($scope, !$scope.show);
	});
});
function $setup($scope) {
	$first($scope, false);
	$show($scope, false);
	$try($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// v:child.marko.setup.js
const _ = [
	$template,
	"D l",
	$setup
];
