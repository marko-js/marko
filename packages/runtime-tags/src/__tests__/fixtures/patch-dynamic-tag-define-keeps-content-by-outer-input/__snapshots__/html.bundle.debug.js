// tags/holder.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/holder.marko/content#2": "__tests__/tags/holder.marko/content#2;D ;<b> </b>",
	"__tests__/tags/holder.marko/content#0": "__tests__/tags/holder.marko/content#0;b%;<!><!><!>",
	"__tests__/tags/holder.marko": "__tests__/tags/holder.marko;b%;<!><!><!>",
	"__tests__/tags/holder.marko/shell#7": "__tests__/tags/holder.marko/shell#7;b%;<!><!><!>"
});
var holder_default = _template("__tests__/tags/holder.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_open = _client_guard($scope0_reason, 3), $wg__input_open = _write_guard($scope0_reason, 3), $wi__input_open__OR__input_flat = _write_if($scope0_reason, 0), $cg__input_note = _client_guard($scope0_reason, 5), $wg__input_note = _write_guard($scope0_reason, 5), $ui__input_flat = _unfilled_if($scope0_reason, 4), $wi__input_flat = _write_if($scope0_reason, 4), $cg__input_flat = _client_guard($scope0_reason, 4), $wi__input_open = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_open__closures = new Set();
	const $input_note__closures = new Set();
	const Fold = { content: _content_resume("__tests__/tags/holder.marko/content#0", ({ content }) => {
		const $scope1_id = _scope_id(), $ui__input_open = _unfilled_if($scope0_reason, 3);
		const $scope1_reason = _scope_reason(), $wi__content = _write_if($scope1_reason, 0);
		$ui__input_open && _patch_write($scope1_id, "PatchMarkedWrite:content", content);
		_if(() => {
			if (input.open) {
				const $scope3_id = _scope_id();
				_dynamic_tag($scope3_id, "#text/0", content, {}, 2, 0, 0, _write_guard($scope1_reason, 0));
				($wi__input_open || $wi__content) && _scope($scope3_id, { _: $wi__content && _scope_with_id($scope1_id) }, "__tests__/tags/holder.marko", "2:4");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, $wg__input_open, 1, 0, 0, ["__tests__/tags/holder.marko/shell#7"], $scope0_reason, 3);
		$cg__input_open && _patch_render($scope1_id, "__tests__/tags/holder.marko/setup/content#8", "content");
		$cg__input_open && _patch_render($scope1_id, "__tests__/tags/holder.marko/subscribe/input_open#1");
		$wi__input_open__OR__input_flat && _subscribe($ui__input_open && $input_open__closures, _scope($scope1_id, {
			content: $ui__input_open && content,
			_: _scope_with_id($scope0_id)
		}, "__tests__/tags/holder.marko", "1:2", { content: "1:16" }), $cg__input_open && "__tests__/tags/holder.marko/subscribe/input_open#1", $wg__input_open);
		$wg__input_open || $wi__input_open__OR__input_flat && _resume_branch($scope1_id);
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 4) ? 0 : input.flat ? "p" : Fold, {}, 10, _content_resume("__tests__/tags/holder.marko/content#2", () => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html(`<b>${_text_mark($scope2_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 5)}</b>`);
		_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope2_id, "__tests__/tags/holder.marko/subscribe/input_note#3", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 5) && $input_note__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/holder.marko", "4:4"), $cg__input_note && "__tests__/tags/holder.marko/subscribe/input_note#3", $wg__input_note);
		$wg__input_note || _resume_branch($scope2_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 5) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/tags/holder.marko/subscribers/input_note#6", "input_note"), { input_note: input.note })]), 0, _write_guard($scope0_reason, 4), $scope0_reason, 4);
	$ui__input_flat && _patch_write($scope0_id, "PatchWrite:Fold", Fold, 1);
	$cg__input_flat && _patch_render($scope0_id, "__tests__/tags/holder.marko/setup/input_flat+Fold#4");
	_scope($scope0_id, {
		input_open: $wi__input_flat && ($ui__input_flat || _unfilled_if($scope0_reason, 3)) && input.open,
		input_note: $wi__input_flat && ($ui__input_flat || _unfilled_if($scope0_reason, 5)) && input.note,
		Fold: $ui__input_flat && Fold,
		"ClosureScopes:input_open/8": $wi__input_open && $input_open__closures,
		"ClosureScopes:input_note/9": _write_if($scope0_reason, 5) && $input_note__closures
	}, "__tests__/tags/holder.marko", 0, {
		input_open: ["input.open"],
		input_note: ["input.note"],
		Fold: "1:9"
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_flat && _patch_write($scope0_id, "PatchMarkedWrite:input_open", input.open, !_server_guard($scope0_reason, 3)) && $cg__input_flat && _patch_subscribers($scope0_id, "__tests__/tags/holder.marko/subscribers/input_open#5", "input_open"), _filled_guard($scope0_reason, 5) && $ui__input_flat && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 5)) && _patch_subscribers($scope0_id, "__tests__/tags/holder.marko/subscribers/input_note#6", "input_note"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button>toggle</button>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_note = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(226 | ($uf__input_note << 3 | $uf__input_note << 11));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	holder_default({
		open,
		note: input.note
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#1", open);
	_scope($scope0_id, {
		open,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
