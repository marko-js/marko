// template.marko
const $setup = [[[
	"Td",
	"a7",
	"",
	"a3"
]], ["a4"]];
_shells({
	a6: "a6;D ;<b> </b>",
	a7: [[[["Pa", "a6"]]], ";b%;<!><!><!>"],
	a: [$setup, "; D lD l%;<a href=/next> </a><p> </p><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_wait = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_wait__closures = /* @__PURE__ */ new Set();
	let msg = input.msg;
	const $sendFn = _resume_scoped(function() {
		msg = "";
	}, "a0", $scope0_id);
	let [send, pending] = _action($scope0_id, "a1");
	_html(`<a href=/next>${_text_mark($scope0_id, "b", pending ? "sending" : "send", 1, 0, 0)}</a>${_el_mark($scope0_id, "a")}<p>${_text_mark($scope0_id, "c", msg)}</p>`);
	_try($scope0_id, "d", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.wait, (x) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "a", x, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</b>`);
			_scope($scope3_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a2", 1);
		$wi__input_wait && _subscribe(_unfilled_if($scope0_reason, 1) && $input_wait__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 1) && "a2", 0);
		$wi__input_wait && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>loading</i>");
	}, void 0, "a3");
	_script($scope0_id, "a4");
	_patch_write($scope0_id, "wk", $sendFn, 1);
	_patch_write($scope0_id, "wm", send, 1);
	_patch_let($scope0_id, "a5", msg, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		i: msg,
		k: $sendFn,
		m: send,
		o: $wi__input_wait && _unfilled_if($scope0_reason, 1) && $input_wait__closures
	});
}, 1);
