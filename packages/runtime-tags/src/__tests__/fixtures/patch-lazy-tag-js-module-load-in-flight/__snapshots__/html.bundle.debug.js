// lazy.marko
const $template$4 = "<button class=lazy> </button>";
const $walks$4 = " D l";
const $setup$4 = [[], ["__tests__/lazy.marko/effect#0"]];
_shells({ "__tests__/lazy.marko": "__tests__/lazy.marko !__tests__/lazy.marko/effect#0; D ;<button class=lazy> </button>" });
var lazy_default = _template("__tests__/lazy.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button class=lazy>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/lazy.marko/effect#0");
	_patch_let($scope0_id, "__tests__/lazy.marko/fill/count#1", count);
	_scope($scope0_id, { count }, "__tests__/lazy.marko", 0, { count: "1:6" });
});

// note.marko
const $template$3 = "<p class=note>static</p>";
const $walks$3 = "b";
const $setup$3 = [[]];
_shells({ "__tests__/note.marko": "__tests__/note.marko,<p class=note>static</p>" });
var note_default = _template("__tests__/note.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<p class=note>static</p>");
});

// card.marko
const $template$2 = "<section><h2> </h2><!></section>";
const $walks$2 = "E l%l";
const $Lazy_withLoadAssets = withLoadAssets(() => lazy_default, "__tests__/lazy.marko", flush, "ready:__tests__/lazy.marko");
const $Note_withLoadAssets = withLoadAssets(() => note_default, "__tests__/note.marko", flush, "ready:__tests__/note.marko");
const $setup$2 = [[]];
_shells({
	"__tests__/card.marko": "__tests__/card.marko;E l%;<section><h2> </h2><!></section>",
	"__tests__/card.marko/shell#0": [[
		[],
		[],
		["#childScope/1>", $setup$4],
		["#childScope/3>", $setup$3]
	], `;${/*@__PURE__*/ ((_w0, _w1) => `b%b/${_w0}&%b/${_w1}&b`)($walks$4, "b")};${/*@__PURE__*/ ((_w0, _w1) => `<!><!>${_w0}<!>${_w1}<!>`)($template$4, $template$3)}`]
});
var card_default = _template("__tests__/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<section><h2>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h2>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "#childScope/1", 0);
			$Lazy_withLoadAssets({});
			_patch_child_end();
			const $childScope2 = _peek_scope_id($scope1_id, "#childScope/3", 1);
			$Note_withLoadAssets({});
			_patch_child_end();
			_scope($scope1_id, {
				"#childScope/1": _existing_scope($childScope),
				"#childScope/3": _existing_scope($childScope2)
			}, "__tests__/card.marko", "6:4");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/card.marko/shell#0"], $scope0_reason, 1);
	_html("</section>");
	_scope($scope0_id, {}, "__tests__/card.marko", 0);
});

// other.marko
const $template$1 = "<button class=other><!>:<!></button>";
const $walks$1 = " D%c%l";
const $setup$1 = [[], ["__tests__/other.marko/effect#0"]];
_shells({ "__tests__/other.marko": "__tests__/other.marko !__tests__/other.marko/effect#0; D%c%;<button class=other><!>:<!></button>" });
var other_default = _template("__tests__/other.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=other>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope0_id, "#text/2", n, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/other.marko/effect#0");
	_patch_let($scope0_id, "__tests__/other.marko/fill/n#1", n);
	_scope($scope0_id, { n }, "__tests__/other.marko", 0, { n: "1:6" });
});

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $Other_withLoadAssets = withLoadAssets(() => other_default, "__tests__/other.marko", flush, "ready:__tests__/other.marko");
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%b%;<!><!><!><!>",
	"__tests__/template.marko/shell#1": [[
		[],
		[],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_label = _write_if($scope0_reason, 2), $ui__input_show__OR__input_label = _unfilled_if($scope0_reason, 0), $ui__input_label = _unfilled_if($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 2), $fg__input_show = _filled_guard($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/1", 0);
			$Other_withLoadAssets({ label: input.label });
			_patch_child_end();
			$cg__input_label && _patch_render($scope1_id, "__tests__/template.marko/setup/input_label#2");
			_scope($scope1_id, {
				_: $wi__input_label && _scope_with_id($scope0_id),
				"#childScope/1": _existing_scope($childScope)
			}, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#1"], $scope0_reason, 1);
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 0) ? 0 : card_default, {
		show: input.show,
		label: input.label
	}, 9, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label#2", "input_label");
	(!$cg__input_show || !$cg__input_label) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_show+input_label#0", (($fg__input_show ? " input_show" : "") + ($fg__input_label ? " input_label" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_show: $wi__input_label && $ui__input_show__OR__input_label && input.show,
		input_label: _write_if($scope0_reason, 1) && ($ui__input_show__OR__input_label || $ui__input_label) && input.label
	}, "__tests__/template.marko", 0, {
		input_show: ["input.show"],
		input_label: ["input.label"]
	}) || ($fg__input_show && $ui__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_show", input.show, !_server_guard($scope0_reason, 1)), $fg__input_label && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)));
}, 1);
