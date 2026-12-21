// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_title($scope["#childScope/0"], "Note");
}
const $input_keep = ($scope, input_keep) => $input_keep$1($scope["#childScope/0"], input_keep);
const $input_note = ($scope, input_note) => $input_note$1($scope["#childScope/0"], input_note);
const $input = ($scope, input) => {
	$input_keep($scope, input.keep);
	$input_note($scope, input.note);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/keep.marko
const $template$2 = "<button>toggle</button><!><!>";
const $walks$2 = " b%c";
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $for_content__$params = ($scope, body) => $for_content__dynamicTag($scope, body);
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", 0, $for_content__$params);
const $if_content__input_items = /*@__PURE__*/ _register("__tests__/tags/keep.marko/setup/input_items#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__for($scope, [$scope._.input_items])));
const $if_content__setup = $if_content__input_items;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/keep.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/tags/keep.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$2($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input$1 = ($scope, input) => $input_items($scope, input.items);
const $input_items = /*@__PURE__*/ _const("input_items", $if_content__input_items);
var keep_default = /*@__PURE__*/ _template("__tests__/tags/keep.marko", $template$2, $walks$2, $setup$2, $input$1);

// tags/plain.marko
const $template$1 = "<p>plain</p>";
const $walks$1 = "b";
const $setup$1 = ($_) => {};
var plain_default = /*@__PURE__*/ _template("__tests__/tags/plain.marko", $template$1, "b");

// tags/panel.marko
const $Title_content__walks = "D l";
const $Title_content__template = "<i> </i>";
const $template = "<!><!><!>";
const $walks = "b%c";
function* yields(...items) {
	yield* items;
}
const $await_content__$params = ($scope, note) => _text($scope["#text/0"], note);
const $await_content = /*@__PURE__*/ _await_content("#text/1", " ", " ");
const $Body_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $Body_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_note#3", "input_note/10", ($scope) => $Body_content__await_promise($scope, $scope._.input_note), 0, "__tests__/tags/panel.marko/subscribers/input_note#6", 0);
const $Body_content__setup = ($scope) => {
	$Body_content__input_note($scope);
	$scope["#childScope/0"]._ = $scope._;
	$Title_content__setup($scope["#childScope/0"]);
	$await_content($scope);
};
const $Body_content = /*@__PURE__*/ _content("__tests__/tags/panel.marko/content#2", /*@__PURE__*/ ((_w0) => `<b>${_w0}<!></b>`)($Title_content__template), /*@__PURE__*/ ((_w0) => `D/${_w0}&%l`)($Title_content__walks), $Body_content__setup);
_content_closures_resume($Body_content);
const $Title_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_title#1", "input_title/9", ($scope) => _text($scope["#text/0"], $scope._.input_title), 0, "__tests__/tags/panel.marko/subscribers/input_title#5", 0);
const $Title_content__setup = $Title_content__input_title;
const $Title_content = /*@__PURE__*/ _content("__tests__/tags/panel.marko/content#0", $Title_content__template, $Title_content__walks, $Title_content__setup);
_content_closures_resume($Title_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_keep__OR__Title__OR__Body = /*@__PURE__*/ _or_setup("__tests__/tags/panel.marko/setup/input_keep+Title+Body#4", 8, ($scope) => $dynamicTag($scope, $scope.input_keep ? keep_default : plain_default, ($_) => ({ items: yields($scope.Body, $scope.Title) })), 2);
const $Title = /*@__PURE__*/ _const("Title", $input_keep__OR__Title__OR__Body);
const $Body = /*@__PURE__*/ _const("Body", $input_keep__OR__Title__OR__Body);
function $setup($scope) {
	$Title($scope, { content: $Title_content($scope) });
	$Body($scope, { content: $Body_content($scope) });
}
const $input_keep = /*@__PURE__*/ _const("input_keep", $input_keep__OR__Title__OR__Body);
const $input = ($scope, input) => {
	$input_title($scope, input.title);
	$input_note($scope, input.note);
	$input_keep($scope, input.keep);
};
const $input_title__closure = /*@__PURE__*/ _closure($Title_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
const $input_note__closure = /*@__PURE__*/ _closure($Body_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template, "b%c", $setup, $input);
