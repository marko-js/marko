// template.marko
const $setup = [[[
	"Te",
	"a4",
	"",
	"a6"
]], ["a7"]];
_shells({
	a3: "a3;D ;<ul> </ul>",
	a4: [[[["Pa", "a3"]]], ";b%;<!><!><!>"],
	a: [$setup, "; D b b%l%;<form method=POST action=/chat><input name=msg><button>Send</button><!></form><!><!>"],
	a2: "a2;D ;<p> </p>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_flash_issues_msg = _write_guard($scope0_reason, 1), $wi__input_thread = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_thread__closures = /* @__PURE__ */ new Set();
	let [send, pending] = _action($scope0_id, "a0");
	_html(`<form method=POST action=/chat><input${_attr_input_value($scope0_id, "b", input.flash?.values?.msg, 0, 1, $scope0_reason, 0)} name=msg>${_el_mark($scope0_id, "b", _write_guard($scope0_reason, 0))}<button${_attr("disabled", pending, $scope0_id, "c", 0, 0)}>Send</button>${_el_mark($scope0_id, "c")}`);
	_if(() => {
		if (input.flash?.issues?.msg) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "a", input.flash.issues.msg, $wg__input_flash_issues_msg, $scope0_reason, 1)}</p>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "d", 1, $wg__input_flash_issues_msg, 1, 0, 0, ["a2"], $scope0_reason, 1);
	_html(`</form>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "e", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "a", input.thread, (thread) => {
			const $scope4_id = _scope_id();
			_html(`<ul>${_text_mark($scope4_id, "a", thread, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</ul>`);
			_scope($scope4_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a5", 1);
		$wi__input_thread && _subscribe(_unfilled_if($scope0_reason, 2) && $input_thread__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 2) && "a5", 0);
		$wi__input_thread && _resume_branch($scope2_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>loading</i>");
	}, void 0, "a6");
	_script($scope0_id, "a7");
	_patch_write($scope0_id, "wo", send, 1);
	_scope($scope0_id, {
		o: send,
		r: $wi__input_thread && _unfilled_if($scope0_reason, 2) && $input_thread__closures
	});
}, 1);
