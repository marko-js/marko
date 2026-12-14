// lazy.marko
const $template$2 = "<button class=lazy> </button>";
const $walks$1 = " D l";
const $setup$2 = [[], ["b0"]];
_shells({ b: "b !b0; D ;<button class=lazy> </button>" });
var lazy_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button class=lazy>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_patch_let($scope0_id, "b1", count);
	_scope($scope0_id, { c: count });
});

// note.marko
const $template$1 = "<p class=note>static</p>";
const $setup$1 = [[]];
_shells({ c: "c,<p class=note>static</p>" });
var note_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	_html("<p class=note>static</p>");
});

// card.marko
const $Lazy_withLoadAssets = withLoadAssets(() => lazy_default, "b", flush, "_b");
const $Note_withLoadAssets = withLoadAssets(() => note_default, "c", flush, "_c");
_shells({
	a: "a;E l%;<section><h2> </h2><!></section>",
	a0: [[
		[],
		[],
		["b>", $setup$2],
		["d>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0, _w1) => `b%b/${_w0}&%b/${_w1}&b`)($walks$1, "b")};${/*@__PURE__*/ ((_w0, _w1) => `<!><!>${_w0}<!>${_w1}<!>`)($template$2, $template$1)}`]
});
var card_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<section><h2>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h2>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "b", 0);
			$Lazy_withLoadAssets({});
			_patch_child_end();
			const $childScope2 = _peek_scope_id($scope1_id, "d", 1);
			$Note_withLoadAssets({});
			_patch_child_end();
			_scope($scope1_id, {
				b: _existing_scope($childScope),
				d: _existing_scope($childScope2)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a0"], $scope0_reason, 1);
	_html("</section>");
	_scope($scope0_id, {});
});

// other.marko
const $template = "<button class=other><!>:<!></button>";
const $walks = " D%c%l";
const $setup = [[], ["d0"]];
_shells({ d: "d !d0; D%c%;<button class=other><!>:<!></button>" });
var other_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=other>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope0_id, "c", n, 2)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "d0");
	_patch_let($scope0_id, "d1", n);
	_scope($scope0_id, { g: n });
});

// template.marko
const $Other_withLoadAssets = withLoadAssets(() => other_default, "d", flush, "_d");
_shells({
	e: "e;b%b%;<!><!><!><!>",
	e1: [[
		[],
		[],
		["b>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template)}`]
});
var template_default = _template("e", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_label = _write_if($scope0_reason, 2), $ui__input_show__OR__input_label = _unfilled_if($scope0_reason, 0), $ui__input_label = _unfilled_if($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 2), $fg__input_show = _filled_guard($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1);
			const $childScope = _peek_scope_id($scope1_id, "b", 0);
			$Other_withLoadAssets({ label: input.label });
			_patch_child_end();
			$cg__input_label && _patch_render($scope1_id, "e0");
			_scope($scope1_id, {
				_: $wi__input_label && _scope_with_id($scope0_id),
				b: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["e1"], $scope0_reason, 1);
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 0) ? 0 : card_default, {
		show: input.show,
		label: input.label
	}, 9, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "e0", "f");
	(!$cg__input_show || !$cg__input_label) && _patch_render($scope0_id, "e2", (($fg__input_show ? " e" : "") + ($fg__input_label ? " f" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		e: $wi__input_label && $ui__input_show__OR__input_label && input.show,
		f: _write_if($scope0_reason, 1) && ($ui__input_show__OR__input_label || $ui__input_label) && input.label
	}) || ($fg__input_show && $ui__input_label && _patch_write($scope0_id, "xe", input.show, !_server_guard($scope0_reason, 1)), $fg__input_label && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 2)));
}, 1);
