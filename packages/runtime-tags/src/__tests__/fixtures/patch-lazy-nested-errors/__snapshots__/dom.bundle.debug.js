// data.ts
async function reviews(n) {
	if (!n) throw new Error("reviews down");
	return `Reviews of ${n}`;
}
async function item(n) {
	if (!n) throw new Error("items down");
	return `Details of ${n}`;
}

// item.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $await_content2__$params = ($scope, i) => _text($scope["#text/0"], i);
const $await_content__$params = ($scope, r) => _text($scope["#text/0"], r);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content2__input_n = /*@__PURE__*/ _closure_get_setup("__tests__/item.marko/subscribe/input_n#5", "input_n/4", ($scope) => $try_content2__await_promise($scope, reviews($scope._._.input_n)), ($scope) => $scope._._);
const $try_content2__setup = ($scope) => {
	$try_content2__input_n($scope);
	$await_content($scope);
};
const $catch_content2__input_n = /*@__PURE__*/ _closure_get_setup("__tests__/item.marko/subscribe/input_n#4", "input_n/4", ($scope) => _text($scope["#text/0"], $scope._._.input_n), ($scope) => $scope._._, "__tests__/item.marko/subscribers/input_n#6", 2);
const $catch_content2__setup = $catch_content2__input_n;
const $catch_content2 = _content_resume("__tests__/item.marko/content#3", "No reviews for item <!>", "b%", $catch_content2__setup);
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", "<p> </p>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content2__$params);
const $try_content__input_n = /*@__PURE__*/ _closure_get_setup("__tests__/item.marko/subscribe/input_n#2", "input_n/4", ($scope) => $try_content__await_promise($scope, item($scope._.input_n)));
const $try_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content2__setup, 0, $catch_content2);
const $try_content__setup = ($scope) => {
	$try_content__input_n($scope);
	$await_content2($scope);
	$try_content__try($scope);
};
const $catch_content__input_n = /*@__PURE__*/ _closure_get_setup("__tests__/item.marko/subscribe/input_n#1", "input_n/4", ($scope) => _text($scope["#text/0"], $scope._.input_n), 0, "__tests__/item.marko/subscribers/input_n#6", 0);
const $catch_content__setup = $catch_content__input_n;
const $catch_content = _content_resume("__tests__/item.marko/content#0", "Item <!> is unavailable", "b%", $catch_content__setup);
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!><!>", "b%b%", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_n($scope, input.n);
const $input_n__closure = /*@__PURE__*/ _closure($catch_content__input_n, $try_content__input_n, $catch_content2__input_n, $try_content2__input_n);
const $input_n = /*@__PURE__*/ _const("input_n", $input_n__closure);
var item_default = /*@__PURE__*/ _template("__tests__/item.marko", $template, "b%c", $setup, $input);

// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%/&c";
let $load_Item_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:item.marko.setup.mjs"));
let $load_Item_tag_input_n = /*@__PURE__*/ _load_signal(($_) => import("./v:item.marko.input_n.mjs"), "ready:__tests__/item.marko");
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/7", ($scope) => _text($scope["#text/1"], $scope.n)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$load_Item_setup($scope, $scope["#childScope/3"], $scope["#text/2"]);
	$n($scope, 0);
	$setup__script($scope);
}
const $input_n = ($scope, input_n) => $load_Item_tag_input_n($scope["#childScope/3"], input_n);
const $input = ($scope, input) => $input_n($scope, input.n);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// v:item.marko.setup.js
const _ = [
	$template,
	"b%c",
	$setup
];
