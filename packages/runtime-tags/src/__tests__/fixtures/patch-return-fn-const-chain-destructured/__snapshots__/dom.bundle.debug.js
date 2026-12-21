// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<output id=out></output>${_w0}${_w1}`)("", $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `0${_w0}&b/${_w1}&`)("", $walks$1);
const $a = _var_resume("__tests__/template.marko/var/a#0", ($scope, a) => $input_fn($scope["#childScope/2"], a?.save));
const $input_title = ($scope, input_title) => {
	$input_title$1($scope["#childScope/0"], input_title);
	$input_label($scope["#childScope/2"], input_title);
};
const $input = ($scope, input) => $input_title($scope, input.title);
function $setup($scope) {
	_var($scope, "#childScope/0", $a);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/make.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $pattern2 = ($scope, $pattern) => $actions($scope, $pattern.actions);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => $pattern2($scope, { actions: { save: $save($scope) } }));
const $actions = /*@__PURE__*/ _const("actions", ($scope) => _return($scope, $scope.actions));
const $input$1 = ($scope, input) => $input_title($scope, input.title);
const $save = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_resumed[_filled_id("__tests__/tags/make.marko/fn/$save#0 input_title")] = $save;
var make_default = /*@__PURE__*/ _template("__tests__/tags/make.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// tags/reader.marko
const $template = "<button class=call>call</button><pre></pre>";
const $walks = " b b";
const $setup = ($_) => {};
const $input_fn__OR__input_label__script = _script_patch(_filled_id("__tests__/tags/reader.marko/effect/input_fn+input_label#0 input_fn input_label"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/1"]);
		el.textContent += (el.fn === $scope.input_fn ? "same;" : "new;") + $scope.input_label;
		el.fn = _debug_el_read($scope["#button/0"]).onclick = $scope.input_fn;
	}
});
const $input_fn__OR__input_label = /*@__PURE__*/ _or_setup("__tests__/tags/reader.marko/setup/input_fn+input_label#1", 6, $input_fn__OR__input_label__script);
const $input_fn = /*@__PURE__*/ _const("input_fn", $input_fn__OR__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_fn__OR__input_label);
const $input = ($scope, input) => {
	$input_fn($scope, input.fn);
	$input_label($scope, input.label);
};
var reader_default = /*@__PURE__*/ _template("__tests__/tags/reader.marko", $template, $walks, 0, $input);
