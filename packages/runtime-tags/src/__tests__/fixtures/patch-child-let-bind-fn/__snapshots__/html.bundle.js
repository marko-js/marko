// tags/picker.marko
const $template = "<button>load</button><ul></ul>";
const $walks = " b b";
const $setup$1 = [[], ["b1"]];
_shells({ b: "b !b1; b ;<button>load</button><ul></ul>" });
var picker_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_refreshing__OR__input_refreshingChange = _unfilled_if($scope0_reason, 0), $fg__input_refreshing = _filled_guard($scope0_reason, 1), $fg__input_refreshingChange = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let refreshing = input.refreshing;
	let catalog = null;
	const load = _resume_scoped(async (refresh) => {
		if (refresh) refreshing = true;
		catalog = ["a", "b"];
		if (refresh) refreshing = false;
	}, "b0", $scope0_id);
	const $return = load;
	_html(`<button>load</button>${_el_mark($scope0_id, "a")}<ul>`);
	_for_of(catalog || [], (item) => {
		const $scope1_id = _scope_id();
		_html(`<li>${_text_mark($scope1_id, "a", item)}</li>`);
		_scope($scope1_id, {});
	}, 0, $scope0_id, "b", 1, 1, 1, "</ul>", 1);
	_script($scope0_id, "b1");
	_patch_write($scope0_id, "wk", load, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "b2", (($fg__input_refreshing ? " e" : "") + ($fg__input_refreshingChange ? " f" : "")).slice(1), $scope0_reason, 0);
	const $refreshingChange = input.refreshingChange || void 0;
	_patch_let($scope0_id, "b3", refreshing, $refreshingChange, $scope0_reason, 1);
	_patch_bind($scope0_id, "wi", $refreshingChange);
	_patch_let($scope0_id, "b4", catalog);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 2) && $ui__input_refreshing__OR__input_refreshingChange && input.refreshing,
		f: _write_if($scope0_reason, 1) && $ui__input_refreshing__OR__input_refreshingChange && input.refreshingChange,
		k: load,
		i: $refreshingChange
	}) || ($fg__input_refreshing && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.refreshing, !_server_guard($scope0_reason, 1)), $fg__input_refreshingChange && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.refreshingChange, !_server_guard($scope0_reason, 2)));
	return $return;
});

// template.marko
const $setup = [
	[],
	["a1"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `0${_w0}&D l b`)($walks)};${((_w0) => `${_w0}<p> </p><button id=outer>outer</button>`)($template)}`] });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let busy = false;
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	let refresh = picker_default({ refreshingChange: _resume_scoped(function(v) {
		busy = v;
	}, "a0", $scope0_id) });
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "c", busy ? "busy" : "idle", 1, 0, 0)}</p><button id=outer>outer</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a1");
	_patch_write($scope0_id, "wf", refresh, 1);
	_scope($scope0_id, {
		f: refresh,
		a: _existing_scope($childScope)
	});
}, 1);
