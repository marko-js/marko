// counter.marko
_shells({ a: "a;D ;<b> </b>" });
var counter_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<b>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
	_scope($scope0_id, {});
});

// lazy.marko
const $template$1 = "<button><!>:<!></button>";
const $walks$1 = " D%c%l";
const $setup$3 = [[], ["b0"]];
_shells({ b: "b !b0; D%c%;<button><!>:<!></button>" });
var lazy_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope0_id, "c", count, 2)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_patch_let($scope0_id, "b1", count);
	_scope($scope0_id, { g: count });
});

// other.marko
const $Lazy_withLoadAssets = withLoadAssets(() => lazy_default, "b", flush, "_b");
const $setup$2 = [
	[],
	[],
	["c>", $setup$3]
];
_shells({ c: [$setup$2, `;${((_w0) => `D l%b/${_w0}&b`)($walks$1)};${((_w0) => `<i> </i><!>${_w0}<!>`)($template$1)}`] });
var other_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<i>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "c", 0);
	$Lazy_withLoadAssets({ label: input.label });
	_patch_child_end();
	_scope($scope0_id, { c: _existing_scope($childScope) });
});

// tags/chooser.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
const $setup$1 = [[], ["e1"]];
_shells({ e: "e !e1; b%;<button>toggle</button><!><!>" });
var chooser_default = _template("e", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_Tag = _filled_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let show = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b");
	_script($scope0_id, "e1");
	$fg__input_Tag && _patch_render($scope0_id, "e2", "e");
	$fg__input_label && _patch_render($scope0_id, "e3", "f");
	_patch_let($scope0_id, "e4", show);
	_scope($scope0_id, {
		e: input.Tag,
		f: input.label,
		g: show
	}) || ($fg__input_Tag && _patch_write($scope0_id, "xe", input.Tag, !_server_guard($scope0_reason, 1)), $fg__input_label && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $setup = [
	[],
	[],
	["b>", $setup$1]
];
_shells({ d: [$setup, `;${((_w0) => `b%b/${_w0}&b`)($walks)};${((_w0) => `<!><!>${_w0}<!>`)($template)}`] });
var template_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_which__OR__input_label = _unfilled_if($scope0_reason, 0), $fg__input_which = _filled_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.which ? counter_default : other_default, { label: input.label }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5);
	const $childScope = _peek_scope_id($scope0_id, "b", 1);
	chooser_default({
		Tag: input.which ? counter_default : other_default,
		label: input.label
	});
	_patch_child_end();
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "d0", (($fg__input_which ? " e" : "") + ($fg__input_label ? " f" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 2) && $ui__input_which__OR__input_label && input.which,
		f: _write_if($scope0_reason, 1) && $ui__input_which__OR__input_label && input.label,
		b: _existing_scope($childScope)
	}) || ($fg__input_which && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.which, !_server_guard($scope0_reason, 1)), $fg__input_label && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 2)));
}, 1);
