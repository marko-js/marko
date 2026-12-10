// template.marko
const $template = "<header><h1> </h1></header><!><!>";
const $walks = "E m%c";
const $setup = ($_) => {};
let $load_PageOne_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:page-one.marko.setup.mjs"));
let $load_PageOne_tag_input_label = /*@__PURE__*/ _load_signal(($_) => import("./v:page-one.marko.input_label.mjs"), "ready:__tests__/page-one.marko");
let $load_PageTwo_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:page-two.marko.setup.mjs"));
let $load_PageTwo_tag_input_label = /*@__PURE__*/ _load_signal(($_) => import("./v:page-two.marko.input_label.mjs"), "ready:__tests__/page-two.marko");
let $load_PageTwo_tag_input_start = /*@__PURE__*/ _load_signal(($_) => import("./v:page-two.marko.input_start.mjs"), "ready:__tests__/page-two.marko");
const $else_content__input_label = /*@__PURE__*/ _if_closure("#text/1", 1, ($scope) => $load_PageTwo_tag_input_label($scope["#childScope/1"], $scope._.input_label), "__tests__/template.marko_2_input_label#0:4/setup");
const $else_content__setup = ($scope) => {
	$else_content__input_label._($scope);
	$else_content__input_start._($scope);
	$load_PageTwo_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
};
const $else_content__input_start = /*@__PURE__*/ _if_closure("#text/1", 1, ($scope) => $load_PageTwo_tag_input_start($scope["#childScope/1"], $scope._.input_start), "__tests__/template.marko_2_input_start#0:6/setup");
const $if_content__input_label = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $load_PageOne_tag_input_label($scope["#childScope/1"], $scope._.input_label), "__tests__/template.marko_1_input_label#0:4/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$load_PageOne_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
};
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	_text($scope["#text/0"], $scope.input_label);
	$if_content__input_label($scope);
	$else_content__input_label($scope);
});
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%/&", $if_content__setup, "<!><!><!>", "b%/&", $else_content__setup);
const $input_page = ($scope, input_page) => $if($scope, input_page <= 0 ? 0 : 1);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_page($scope, input.page);
	$input_start($scope, input.start);
};
const $input_start = /*@__PURE__*/ _const("input_start", $else_content__input_start);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

// page-one.marko
const $template = "<p class=one>one <!></p>";
const $walks = "Db%l";
const $setup = ($_) => {};
const $input_label = ($scope, input_label) => _text($scope["#text/0"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var page_one_default = /*@__PURE__*/ _template("__tests__/page-one.marko", $template, $walks, 0, $input);

// tags/maybe-standalone.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $else_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $else_content__input_content = /*@__PURE__*/ _if_closure("#text/0", 1, ($scope) => $else_content__dynamicTag($scope, $scope._.input_content), "__tests__/tags/maybe-standalone.marko_2_input_content#0:4/setup");
const $else_content__setup = $else_content__input_content;
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_content), "__tests__/tags/maybe-standalone.marko_1_input_content#0:4/setup");
const $if_content__setup = $if_content__input_content;
const $if = /*@__PURE__*/ _if("#text/0", "<section><!></section>", "D%", $if_content__setup, "<div class=embedded><!></div>", "D%", $else_content__setup);
const $input_standalone = ($scope, input_standalone) => $if($scope, input_standalone ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_standalone($scope, input.standalone);
	$input_content($scope, input.content);
};
const $input_content = /*@__PURE__*/ _const("input_content", ($scope) => {
	$if_content__input_content($scope);
	$else_content__input_content($scope);
});
var maybe_standalone_default = /*@__PURE__*/ _template("__tests__/tags/maybe-standalone.marko", $template$1, "b%c", 0, $input$1);

// page-two.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<p class=two> </p>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&D l`)("b%c");
const $maybestandalone_content__input_label = /*@__PURE__*/ _closure_get("input_label/7", ($scope) => _text($scope["#text/2"], $scope._.input_label), "__tests__/page-two.marko_1_input_label#0:5/subscribe");
const $maybestandalone_content__setup__script = _script("__tests__/page-two.marko_1", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope._, +$scope._.count + 1);
}));
const $maybestandalone_content__setup = ($scope) => {
	$maybestandalone_content__input_label($scope);
	$maybestandalone_content__count($scope);
	$maybestandalone_content__setup__script($scope);
};
const $maybestandalone_content__count = /*@__PURE__*/ _closure_get("count/8", ($scope) => _text($scope["#text/1"], $scope._.count), "__tests__/page-two.marko_1_count#0:6/subscribe");
const $maybestandalone_content = /*@__PURE__*/ _content("__tests__/page-two.marko_1*content", "<button class=x><!> <!></button>", " D%c%", $maybestandalone_content__setup);
const $count__closure = /*@__PURE__*/ _closure($maybestandalone_content__count);
const $count = /*@__PURE__*/ _fill_let("__tests__/page-two.marko_0_count#6/fill", "count/6", ($scope) => {
	_text($scope["#text/1"], $scope.count + 1);
	$count__closure($scope);
});
const $input_start = $count;
function $setup($scope) {
	$input_content($scope["#childScope/0"], $maybestandalone_content($scope));
	$input_standalone($scope["#childScope/0"]);
}
const $input = ($scope, input) => {
	$input_start($scope, input.start);
	$input_label($scope, input.label);
};
const $input_label__closure = /*@__PURE__*/ _closure($maybestandalone_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var page_two_default = /*@__PURE__*/ _template("__tests__/page-two.marko", $template, $walks, $setup, $input);

// v:page-one.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];

// v:page-two.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
