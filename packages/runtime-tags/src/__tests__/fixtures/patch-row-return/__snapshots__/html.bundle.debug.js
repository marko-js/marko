// tags/price.marko
const $template$2 = "<b> </b>";
const $walks$2 = "D l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/price.marko": "^__tests__/tags/price.marko;D ;<b> </b>" });
var price_default = _template("__tests__/tags/price.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<b>${_text_mark($scope0_id, "#text/0", input.cents, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
	const $return = input.cents > 1e3 ? "expensive" : "cheap";
	_scope($scope0_id, {}, "__tests__/tags/price.marko", 0);
	return $return;
});

// tags/rows.marko
const $template$1 = "<button>Next</button><!><!><!>";
const $walks$1 = " b%b%c";
const $setup$1 = [[], ["__tests__/tags/rows.marko/effect#0"]];
_shells({
	"__tests__/tags/rows.marko": "__tests__/tags/rows.marko !__tests__/tags/rows.marko/effect#0; b%b%;<button>Next</button><!><!><!>",
	"__tests__/tags/rows.marko/shell#3": "__tests__/tags/rows.marko/shell#3;b%;<!><!><!>"
});
var rows_default = _template("__tests__/tags/rows.marko", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_rows = _server_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2), $fg__input_rows2 = _filled_guard($scope0_reason, 1), $cg__input_rows = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let pick = 0;
	_html(`<button>Next</button>${_el_mark($scope0_id, "#button/0")}`);
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id(), $fg__input_rows = _filled_guard($scope0_reason, 1);
		$fg__input_rows && _unfilled_if($scope0_reason, 2) && _patch_write($scope1_id, "PatchMarkedWrite:row", row, !$sg__input_rows);
		_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.content, { row }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 2);
		_patch_render($scope1_id, "__tests__/tags/rows.marko/setup/input_content+row#5", ((_filled_guard($scope0_reason, 2) ? " ^input_content" : "") + ($fg__input_rows ? " row" : "")).slice(1), $scope0_reason, 0);
		_write_if($scope0_reason, 0) && _scope($scope1_id, {
			row: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 0) && row,
			_: _scope_with_id($scope0_id)
		}, "__tests__/tags/rows.marko", "3:2", { row: "3:6" });
	}, "id", $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/tags/rows.marko/shell#3", $scope0_reason, 1);
	_dynamic_tag($scope0_id, "#text/2", _client_renders($scope0_reason, 0) ? 0 : input.content, { row: input.rows[pick % input.rows.length] }, 8);
	_script($scope0_id, "__tests__/tags/rows.marko/effect#0");
	$fg__input_content && $cg__input_rows && _patch_render($scope0_id, "__tests__/tags/rows.marko/setup/input_content#4", "input_content");
	(!$cg__input_rows || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/rows.marko/setup/input_rows+input_content+pick#2", (($fg__input_rows2 ? " input_rows" : "") + ($fg__input_content ? " input_content" : "")).slice(1));
	_patch_let($scope0_id, "__tests__/tags/rows.marko/fill/pick#1", pick);
	_scope($scope0_id, {
		input_rows: input.rows,
		input_content: input.content,
		pick
	}, "__tests__/tags/rows.marko", 0, {
		input_rows: ["input.rows"],
		input_content: ["input.content"],
		pick: "1:6"
	}) || ($fg__input_rows2 && _patch_write($scope0_id, "PatchMarkedWrite:input_rows", input.rows, !$sg__input_rows), $fg__input_content && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko/content#1": [[
		[],
		[],
		["#childScope/0>", $setup$2]
	]],
	"__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&b`)($walks$1)};${((_w0) => `${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_list = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_list << 1 | $uf__input_list << 3);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/0", 1);
	rows_default({
		rows: input.list,
		content: _content_resume("__tests__/template.marko/content#1", ({ row }) => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			const $unfilled = _unfilled_if();
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0, $unfilled);
			let label = price_default({ cents: row.cents });
			$unfilled && _var($scope1_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/label#0");
			_patch_child_end();
			_html(` <em>${_text_mark($scope1_id, "#text/2", label, 1, 4, 0)}</em>`);
			_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "1:2");
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope2) }, "__tests__/template.marko", 0);
}, 1);
