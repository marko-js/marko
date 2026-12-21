// tags/reader.marko
const $template = "<output></output>";
const $walks = " b";
const $setup = ($_) => {};
const $read__script = _script_patch(_filled_id("__tests__/tags/reader.marko/effect/read#0 read"), ($scope) => _debug_el_read($scope["#output/0"]).textContent = $scope.read());
const $read = /*@__PURE__*/ _const("read", $read__script);
const $input_read = $read;
const $input = ($scope, input) => $input_read($scope, input.read);
var reader_default = /*@__PURE__*/ _template("__tests__/tags/reader.marko", $template, " b", 0, $input);

// template.marko
const $template = "<output></output><!><!>";
const $walks = " b%/&c";
let $load_Reader_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:reader.marko.setup.mjs"));
let $load_Reader_tag_input_read = /*@__PURE__*/ _load_signal(($_) => import("./v:reader.marko.input_read.mjs"), "ready:__tests__/tags/reader.marko");
const $input_title__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_title#1 input_title"), ($scope) => _debug_el_read($scope["#output/0"]).textContent = $scope.input_title);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => {
	$load_Reader_tag_input_read($scope["#childScope/2"], $read($scope));
	$input_title__script($scope);
});
function $setup($scope) {
	$load_Reader_setup($scope, $scope["#childScope/2"], $scope["#text/1"]);
}
const $input = ($scope, input) => $input_title($scope, input.title);
const $read = ($scope) => function() {
	return $scope.input_title + "!";
};
_resumed[_filled_id("__tests__/template.marko/fn/$read#0 input_title")] = $read;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/v:reader.marko.setup.js
const _ = [
	$template,
	" b",
	$setup
];
