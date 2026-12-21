// tags/keep.marko
const $template$2 = "<button>toggle</button><!><!>";
const $walks$2 = " b%c";
const $await_content2__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $await_content2__$params = ($scope, body) => $await_content2__dynamicTag($scope, body);
const $await_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $await_content__$params = ($scope, next) => $await_content__dynamicTag($scope, next?.value);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%");
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__input_items = /*@__PURE__*/ _register("__tests__/tags/keep.marko/setup/input_items#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__await_promise($scope, $scope._.input_items.next())));
const $if_content__setup = ($scope) => {
	$if_content__input_items._($scope);
	$if_content__input_later._($scope);
	$await_content($scope);
	$await_content2($scope);
};
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", "<!><!><!>", "b%");
const $if_content__await_promise2 = /*@__PURE__*/ _await_promise("#text/1", $await_content2__$params);
const $if_content__input_later = /*@__PURE__*/ _register("__tests__/tags/keep.marko/setup/input_later#3", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__await_promise2($scope, $scope._.input_later)));
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!><!>", "b%b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/keep.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/6", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/tags/keep.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$2($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input$1 = ($scope, input) => {
	$input_items($scope, input.items);
	$input_later$1($scope, input.later);
};
const $input_items = /*@__PURE__*/ _const("input_items", $if_content__input_items);
const $input_later$1 = /*@__PURE__*/ _const("input_later", $if_content__input_later);
var keep_default = /*@__PURE__*/ _template("__tests__/tags/keep.marko", $template$2, $walks$2, $setup$2, $input$1);

// tags/plain.marko
const $template$1 = "<p>plain</p>";
const $walks$1 = "b";
const $setup$1 = ($_) => {};
var plain_default = /*@__PURE__*/ _template("__tests__/tags/plain.marko", $template$1, "b");

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
async function* yields(content) {
	yield content;
}
const $Later_content__input_later = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_later#3", "input_later/10", ($scope) => _text($scope["#text/0"], $scope._.input_later), 0, "__tests__/template.marko/subscribers/input_later#6", 0);
const $Later_content__setup = $Later_content__input_later;
const $Later_content = /*@__PURE__*/ _content("__tests__/template.marko/content#2", "<b> </b>", "D ", $Later_content__setup);
_content_closures_resume($Later_content);
const $Yielded_content__input_yielded = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_yielded#1", "input_yielded/9", ($scope) => _text($scope["#text/0"], $scope._.input_yielded), 0, "__tests__/template.marko/subscribers/input_yielded#5", 0);
const $Yielded_content__setup = $Yielded_content__input_yielded;
const $Yielded_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<b> </b>", "D ", $Yielded_content__setup);
_content_closures_resume($Yielded_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_keep__OR__Yielded__OR__Later = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_keep+Yielded+Later#4", 8, ($scope) => $dynamicTag($scope, $scope.input_keep ? keep_default : plain_default, ($_) => ({
	items: yields($scope.Yielded),
	later: $scope.input_keep && resolveAfter($scope.Later, 1)
})), 2);
const $Yielded = /*@__PURE__*/ _const("Yielded", $input_keep__OR__Yielded__OR__Later);
const $Later = /*@__PURE__*/ _const("Later", $input_keep__OR__Yielded__OR__Later);
function $setup($scope) {
	$Yielded($scope, { content: $Yielded_content($scope) });
	$Later($scope, { content: $Later_content($scope) });
}
const $input_keep = /*@__PURE__*/ _const("input_keep", $input_keep__OR__Yielded__OR__Later);
const $input = ($scope, input) => {
	$input_yielded($scope, input.yielded);
	$input_later($scope, input.later);
	$input_keep($scope, input.keep);
};
const $input_yielded__closure = /*@__PURE__*/ _closure($Yielded_content__input_yielded);
const $input_yielded = /*@__PURE__*/ _const("input_yielded", $input_yielded__closure);
const $input_later__closure = /*@__PURE__*/ _closure($Later_content__input_later);
const $input_later = /*@__PURE__*/ _const("input_later", $input_later__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
