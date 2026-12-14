// tags/doc-shell.marko
const $template$2 = "<body><p>document</p></body>";
const $walks$2 = "b";
const $setup$2 = [[]];
_shells({ "__tests__/tags/doc-shell.marko": "__tests__/tags/doc-shell.marko,<body><p>document</p></body>" });
var doc_shell_default = _template("__tests__/tags/doc-shell.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<body><p>document</p>"), _trailers("</body>");
}, 1);

// tags/child.marko
const $template$1 = "<button class=x><!> <!></button><p class=total> </p><!><!>";
const $walks$1 = " D%c%lD l%c";
const $setup$1 = [[], ["__tests__/tags/child.marko_0"]];
_shells({
	"__tests__/tags/child.marko": "__tests__/tags/child.marko !__tests__/tags/child.marko_0; D%c%lD l%;<button class=x><!> <!></button><p class=total> </p><!><!>",
	"__tests__/tags/child.marko_1*shell": [[
		[],
		[],
		["#childScope/0>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("b")};${$template$2}`]
});
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label_length = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let count = input.start;
	const total = count + input.label.length;
	_html(`<button class=x>${_text_mark($scope0_id, "#text/1", count)} ${_text_mark($scope0_id, "#text/2", input.label, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</button>${_el_mark($scope0_id, "#button/0")}<p class=total>${_text_mark($scope0_id, "#text/3", total)}</p>`);
	_if(() => {
		if (input.doc) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			doc_shell_default({});
			_patch_child_end();
			_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/child.marko", "5:2");
			return 0;
		}
	}, $scope0_id, "#text/4", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["__tests__/tags/child.marko_1*shell"], $scope0_reason, 3);
	_script($scope0_id, "__tests__/tags/child.marko_0");
	!_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/tags/child.marko_0_input_label_length#9_count#11/setup", $fg__input_label_length && "input_label_length");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/tags/child.marko_0_count#11/fill", count);
	_scope($scope0_id, {
		input_label_length: input.label?.length,
		count
	}, "__tests__/tags/child.marko", 0, {
		input_label_length: ["input.label.length"],
		count: "1:6"
	}) || $fg__input_label_length && _patch_write($scope0_id, "PatchMarkedWrite:input_label_length", input.label?.length, !_server_guard($scope0_reason, 2));
}, 1);

// template.marko
const $template = "<h1> </h1><!><!>";
const $walks = "D l%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;D l%;<h1> </h1><!><!>",
	"__tests__/template.marko_1*shell": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 1), $fg__input_start = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<h1>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</h1>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 3) << 1 | $uf__input_label << 3 | $uf__input_label << 5);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			child_default({
				label: input.label,
				start: input.start
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:4/setup");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko_1_input_start#0:6/setup");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 2);
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_label#0:4/setup", "input_label");
	$fg__input_start && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_start#0:6/setup", "input_start");
	_scope($scope0_id, {
		input_label: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label,
		input_start: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.start
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_start: ["input.start"]
	}) || ($fg__input_label && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)), $fg__input_start && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_start", input.start, !_server_guard($scope0_reason, 3)));
}, 1);
