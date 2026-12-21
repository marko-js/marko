// lazy.marko
const $template$1 = "<div> </div>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/lazy.marko": "__tests__/lazy.marko;D ;<div> </div>" });
var lazy_default = _template("__tests__/lazy.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_match__OR__input_text = _unfilled_if($scope0_reason, 0), $uf__input_match = _updates_from($scope0_reason, 1), $fg__input_text = _filled_guard($scope0_reason, 2), $uf__input_match__OR__input_text = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_filled_guard($scope0_reason, 1) && ($ui__input_match__OR__input_text || _unfilled_if()) && _patch_write($scope0_id, "PatchMarkedWrite:input_match", input.match, !_server_guard($scope0_reason, 1));
	const highlight = _bind_resume(function(text) {
		return text.replace(input.match, (m) => `<b class=${$global$1.user.theme}>${m}</b>`);
	}, "__tests__/lazy.marko/fn/$highlight#0", $scope0_id);
	_html(`<div>${_html_mark($scope0_id, "#text/0", highlight(input.text), 1, (2 | $uf__input_match__OR__input_text) << 1, 0)}</div>`);
	_fill_global_subscribe("__tests__/lazy.marko/global/$global_user#1", $scope0_id, _client_guard($scope0_reason, 1));
	_patch_render($scope0_id, "__tests__/lazy.marko/setup/input_text+highlight#2", (($fg__input_text ? " input_text" : "") + (_filled_guard((2 | $uf__input_match) << 1, 0) ? " highlight" : "")).slice(1), (2 | $uf__input_match__OR__input_text) << 1, 0);
	_scope($scope0_id, {
		input_match: ($ui__input_match__OR__input_text || _unfilled_if()) && input.match,
		input_text: ($ui__input_match__OR__input_text || _unfilled_if()) && input.text,
		highlight: _write_if($scope0_reason, 2) && $ui__input_match__OR__input_text && highlight
	}, "__tests__/lazy.marko", 0, {
		input_match: ["input.match"],
		input_text: ["input.text"],
		highlight: "1:8"
	}) || ($fg__input_text && ($ui__input_match__OR__input_text || _unfilled_if()) && _patch_write($scope0_id, "PatchMarkedWrite:input_text", input.text, !_server_guard($scope0_reason, 2)), _filled_guard((2 | $uf__input_match) << 1, 0) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:highlight", highlight, !_server_guard((2 | $uf__input_match) << 1, 0)));
});

// template.marko
const $template = "<button>edit</button><!><!>";
const $walks = " b%c";
const $Lazy_withLoadAssets = withLoadAssets(() => lazy_default, "__tests__/lazy.marko", flush, "ready:__tests__/lazy.marko", [{
	type: "on-click",
	selector: "body"
}]);
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko/shell#5",
	"",
	"__tests__/template.marko/content#3"
]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#6": [[
		["__tests__/template.marko/subscribe/text#2"],
		[],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)("D l")};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1)}`],
	"__tests__/template.marko/shell#5": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#6"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, "; b%;<button>edit</button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $text__closures = new Set();
	const $input_pending__closures = new Set();
	let text = "axbx";
	_html(`<button>edit</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.pending, () => {
			const $scope2_id = _scope_id();
			_set_scope_reason(34);
			const $childScope = _peek_scope_id($scope2_id, "#childScope/1", 0);
			$Lazy_withLoadAssets({
				text,
				match: /x/g
			});
			_patch_child_end();
			_subscribe($text__closures, _scope($scope2_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", "6:4"), "__tests__/template.marko/subscribe/text#2", 0);
			_resume_branch($scope2_id);
		}, 1, 0, 1, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_pending#1", 1);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_pending__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2"), _client_guard($scope0_reason, 0) && "__tests__/template.marko/subscribe/input_pending#1", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("waiting");
	}, void 0, "__tests__/template.marko/content#3");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/text#4", text);
	_scope($scope0_id, {
		"ClosureScopes:text/7": $text__closures,
		"ClosureScopes:input_pending/6": _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_pending__closures
	}, "__tests__/template.marko", 0);
}, 1);
