// child.marko
const $template = "<span class=child><!>/<!></span><span class=applied> </span>";
const $walks = "D%c%lD l";
const $setup = ($_) => {};
const applied = [];
function apply(value) {
	applied.push(value);
	return applied.join();
}
const $initial = /*@__PURE__*/ _let("initial/6", ($scope) => _text($scope["#text/1"], $scope.initial));
const $input_value = ($scope, input_value) => {
	_text($scope["#text/0"], input_value);
	_text($scope["#text/2"], apply(input_value));
	$initial($scope, input_value);
};
const $input = ($scope, input) => $input_value($scope, input.value);
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, $walks, $setup, $input);

// template.marko
const $template = "<button class=first>first</button><button class=show>show</button><button class=inc>inc</button><!><!><!>";
const $walks = " b b b%b%c";
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_value = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_value.mjs"));
const $placeholder_content = _content_resume("__tests__/template.marko_4*content", "<em>loading</em>");
const $if_content2__setup = ($scope) => {
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$load_Child_tag_input_value($scope["#childScope/1"], 0);
};
const $if_content__count = /*@__PURE__*/ _closure_get("count/9", ($scope) => $load_Child_tag_input_value($scope["#childScope/1"], $scope._._.count), ($scope) => $scope._._, "__tests__/template.marko_2_count#0:7/subscribe");
const $if_content__setup = ($scope) => {
	$if_content__count($scope);
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
};
const $try_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%/&", $if_content__setup);
const $try_content__show = /*@__PURE__*/ _closure_get("show/8", ($scope) => $try_content__if($scope, $scope._.show ? 0 : 1), 0, "__tests__/template.marko_1_show#0:6/subscribe");
const $try_content__setup = $try_content__show;
const $if = /*@__PURE__*/ _if("#text/3", "<!><!><!>", "b%/&", $if_content2__setup);
const $first = /*@__PURE__*/ _let("first/5", ($scope) => $if($scope, $scope.first ? 0 : 1));
const $show__closure = /*@__PURE__*/ _closure($try_content__show);
const $show = /*@__PURE__*/ _let("show/6", $show__closure);
const $count__closure = /*@__PURE__*/ _closure($if_content__count);
const $count = /*@__PURE__*/ _let("count/7", $count__closure);
const $try = /*@__PURE__*/ _try("#text/4", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$first($scope, true);
	});
	_on($scope["#button/1"], "click", function() {
		$show($scope, true);
	});
	_on($scope["#button/2"], "click", function() {
		$count($scope, +$scope.count + 1);
	});
});
function $setup($scope) {
	$first($scope, false);
	$show($scope, false);
	$count($scope, 1);
	$try($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
