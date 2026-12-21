// card.marko
const $template$1 = "<section><h2> </h2><!></section>";
const $walks$1 = "E l%l";
const $setup$1 = ($_) => {};
let $load_Lazy_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:lazy.marko.setup.mjs"));
let $load_Note_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:note.marko.setup.mjs"));
const $if_content__setup$1 = ($scope) => {
	$load_Lazy_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$load_Note_setup($scope, $scope["#childScope/3"], $scope["#text/2"]);
};
const $input_label$1 = ($scope, input_label) => _text($scope["#text/0"], input_label);
const $if$1 = /*@__PURE__*/ _if("#text/1", "<!><!><!><!>", "b%/&b%/&", $if_content__setup$1);
const $input_show$1 = ($scope, input_show) => $if$1($scope, input_show ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_label$1($scope, input.label);
	$input_show$1($scope, input.show);
};
var card_default = /*@__PURE__*/ _template("__tests__/card.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = ($_) => {};
let $load_Other_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:other.marko.setup.mjs"));
let $load_Other_tag_input_label = /*@__PURE__*/ _load_signal(($_) => import("./v:other.marko.input_label.mjs"), "ready:__tests__/other.marko");
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $load_Other_tag_input_label($scope["#childScope/1"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$load_Other_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
};
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%/&", $if_content__setup);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_show__OR__input_label = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_show+input_label#0", 6, ($scope) => $dynamicTag($scope, card_default, ($_) => ({
	show: $scope.input_show,
	label: $scope.input_label
})));
const $input_show = /*@__PURE__*/ _const("input_show", ($scope) => {
	$if($scope, $scope.input_show ? 0 : 1);
	$input_show__OR__input_label($scope);
});
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	$input_show__OR__input_label($scope);
	$if_content__input_label($scope);
});
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

// lazy.marko
const $template = "<button class=lazy> </button>";
const $walks = " D l";
const $count = /*@__PURE__*/ _fill("__tests__/lazy.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/2", ($scope) => _text($scope["#text/1"], $scope.count)));
const $setup__script = _script("__tests__/lazy.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
var lazy_default = /*@__PURE__*/ _template("__tests__/lazy.marko", $template, $walks, $setup);

// note.marko
const $template = "<p class=note>static</p>";
const $walks = "b";
const $setup = ($_) => {};
var note_default = /*@__PURE__*/ _template("__tests__/note.marko", $template, "b");

// other.marko
const $template = "<button class=other><!>:<!></button>";
const $walks = " D%c%l";
const $n = /*@__PURE__*/ _fill("__tests__/other.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/6", ($scope) => _text($scope["#text/2"], $scope.n)));
const $setup__script = _script("__tests__/other.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => _text($scope["#text/1"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var other_default = /*@__PURE__*/ _template("__tests__/other.marko", $template, $walks, $setup, $input);

// v:lazy.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];

// v:note.marko.setup.js
const _ = [
	$template,
	"b",
	$setup
];

// v:other.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
