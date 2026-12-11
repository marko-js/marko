// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", rejectAfter(/* @__PURE__ */ new Error("fail"), 1), (v) => {
			_scope_id();
			_html(`<span>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_portal_class("body", "loading");
		_portal_attr("body", "data-phase", "loading");
		_portal_resume($scope2_id, "a0", 1);
		_portal_body("body", () => {
			_scope_id();
			_html("<div class=ph-banner>Loading...</div>");
		}, $scope2_id, "b");
		_html("<span>loading</span>");
	}, (err) => {
		const $scope4_reason = _scope_reason(), $wg__err_message = _write_guard($scope4_reason, 0), $wi__err_message = _write_if($scope4_reason, 0);
		const $scope4_id = _scope_id();
		const $catch_content__err_message__closures = /* @__PURE__ */ new Set();
		_portal_class("body", "errored");
		_portal_attr("body", "data-phase", "error");
		_portal_resume($scope4_id, "a1", 1);
		_portal_body("body", () => {
			const $scope5_id = _scope_id();
			_html(`<div class=err-banner>${_text_mark($scope5_id, "a", err.message, $wg__err_message)}</div>`);
			$wi__err_message && _subscribe($catch_content__err_message__closures, _scope($scope5_id, { _: _scope_with_id($scope4_id) }), "a2", $wg__err_message);
		}, $scope4_id, "c");
		_html(`<span>error: ${_text_mark($scope4_id, "a", err.message, $wg__err_message * 2)}</span>`);
		$wi__err_message && _scope($scope4_id, { g: $catch_content__err_message__closures });
	}, "a3", "a4");
	_html("</main>"), _trailers("</body></html>");
}, 1);
