// child.marko
const $template = "<button><!>:<!></button>";
const $walks = " D%c%l";
const $shared = /*@__PURE__*/ _let("shared/7");
const $input_shared = $shared;
const $count = /*@__PURE__*/ _let("count/8", ($scope) => _text($scope["#text/2"], $scope.count));
const $setup__script = _script("__tests__/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, $scope.count + $scope.shared[$scope.input_label]);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	_attr_class($scope["#button/0"], $scope.input_label);
	_text($scope["#text/1"], $scope.input_label);
});
const $input = ($scope, input) => {
	$input_shared($scope, input.shared);
	$input_label($scope, input.label);
};
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, $walks, $setup, $input);

// template.marko
const $template = "<!><!><button class=tick>update</button><button class=hide>hide</button><!><!><!>";
const $walks = "b%/&b b b%b%c";
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_label = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_label.mjs"));
let $load_Child_tag_input_shared = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_shared.mjs"));
const $await_content2__$params = ($scope, value) => _text($scope["#text/0"], value);
const $placeholder_content = _content_resume("__tests__/template.marko/content#2", "loading");
const $await_content__shared = /*@__PURE__*/ _closure_get("shared/9", ($scope) => $load_Child_tag_input_shared($scope["#childScope/1"], $scope._.shared));
const $await_content__setup = ($scope) => {
	$await_content__shared($scope);
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
};
const $await_content__$params = ($scope, label) => $load_Child_tag_input_label($scope["#childScope/1"], label);
const $try_content__shared = /*@__PURE__*/ _closure_get("shared/9", ($scope) => $load_Child_tag_input_shared($scope["#childScope/1"], $scope._._.shared), ($scope) => $scope._._);
const $try_content__setup = ($scope) => {
	$try_content__shared($scope);
	$try_content__tick($scope);
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$load_Child_tag_input_label($scope["#childScope/1"], "held");
	$await_content2($scope);
};
const $await_content2 = /*@__PURE__*/ _await_content("#text/2", " ", " ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/2", $await_content2__$params);
const $try_content__tick = /*@__PURE__*/ _closure_get("tick/10", ($scope) => $try_content__await_promise($scope, $scope._._.tick ? new Promise(() => {}) : resolveAfter("done", 2)), ($scope) => $scope._._, "__tests__/template.marko/subscribe/tick#1");
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!><!>", "b%/&b%", $try_content__setup, $placeholder_content);
const $if_content__setup = $if_content__try;
const $shared = /*@__PURE__*/ _const("shared");
const $tick__closure = /*@__PURE__*/ _closure($try_content__tick);
const $tick = /*@__PURE__*/ _let("tick/7", $tick__closure);
const $if = /*@__PURE__*/ _if("#text/4", "<!><!><!>", "b%", $if_content__setup);
const $show = /*@__PURE__*/ _let("show/8", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $await_content = /*@__PURE__*/ _await_content("#text/5", "<!><!><!>", "b%/&", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/5", $await_content__$params);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	_on($scope["#button/2"], "click", function() {
		$tick($scope, +$scope.tick + 1);
	});
	_on($scope["#button/3"], "click", function() {
		$show($scope, false);
	});
});
function $setup($scope) {
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$load_Child_tag_input_label($scope["#childScope/1"], "first");
	$load_Child_tag_input_shared($scope["#childScope/1"], { first: 3 });
	$await_content($scope);
	$shared($scope, {
		held: 1,
		streamed: 2
	});
	$tick($scope, 0);
	$show($scope, true);
	$await_promise($scope, resolveAfter("streamed", 1));
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
