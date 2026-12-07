// child.marko
const $template = "<span class=child><!>/<!></span>";
const $walks = "D%c%l";
const $setup = ($_) => {};
const $initial = /*@__PURE__*/ _let("initial/5", ($scope) => _text($scope["#text/1"], $scope.initial));
const $input_value = ($scope, input_value) => {
	_text($scope["#text/0"], input_value);
	$initial($scope, input_value);
};
const $input = ($scope, input) => $input_value($scope, input.value);
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, $walks, 0, $input);

// template.marko
const $template = "<button class=show>show</button><button class=pend>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b b%c";
const initialValue = 1;
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_value = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_value.mjs"));
const $if_content__settled = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $load_Child_tag_input_value($scope["#childScope/1"], $scope._.settled));
const $if_content__setup = ($scope) => {
	$if_content__settled._($scope);
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
};
const $placeholder_content = _content_resume("__tests__/template.marko_3*content", "<em>loading</em>");
const $await_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%/&", $if_content__setup);
const $await_content__show = /*@__PURE__*/ _closure_get("show/7", ($scope) => $await_content__if($scope, $scope._._.show ? 0 : 1), ($scope) => $scope._._, "__tests__/template.marko_2_show#0:4/subscribe");
const $await_content__setup = $await_content__show;
const $await_content__settled = /*@__PURE__*/ _const("settled", $if_content__settled);
const $await_content__$params = $await_content__settled;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__value = /*@__PURE__*/ _closure_get("value/8", ($scope) => $try_content__await_promise($scope, $scope._.value), 0, "__tests__/template.marko_1_value#0:5/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__value($scope);
	$await_content($scope);
};
const $show__closure = /*@__PURE__*/ _closure($await_content__show);
const $show = /*@__PURE__*/ _let("show/4", $show__closure);
const $value__closure = /*@__PURE__*/ _closure($try_content__value);
const $value = /*@__PURE__*/ _let("value/5", $value__closure);
const $resolve = /*@__PURE__*/ _let("resolve/6");
const $try = /*@__PURE__*/ _try("#text/3", "<b>content</b><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$show($scope, true);
	});
	_on($scope["#button/1"], "click", function() {
		$value($scope, new Promise((r) => {
			$resolve($scope, r);
		}));
	});
	_on($scope["#button/2"], "click", function() {
		$scope.resolve(2);
	});
});
function $setup($scope) {
	$show($scope, false);
	$value($scope, initialValue);
	$resolve($scope);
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
