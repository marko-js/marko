// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_portal_class("body", "tentative");
		_portal_attr("body", "data-state", "trying");
		_portal_style_item("body", "color", "red");
		_portal_resume($scope1_id, "a2", 1);
		_portal_body("body", () => {
			_scope_id();
			_html("<div class=tentative-banner>Trying...</div>");
		}, $scope1_id, "c");
		_await($scope1_id, "a", rejectAfter(/* @__PURE__ */ new Error("boom"), 1), (v) => {
			_scope_id();
			_html(`<p>${_escape(v)}</p>`);
		}, 0);
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason(), $wg__err_message = _write_guard($scope2_reason, 0), $wi__err_message = _write_if($scope2_reason, 0);
		const $scope2_id = _scope_id();
		const $catch_content__err_message__closures = /* @__PURE__ */ new Set();
		_portal_class("body", "caught");
		_portal_attr("body", "data-state", "error");
		_portal_style_item("body", "color", "blue");
		_portal_resume($scope2_id, "a0", 1);
		_portal_body("body", () => {
			const $scope3_id = _scope_id();
			_html(`<div class=caught-banner>${_text_mark($scope3_id, "a", err.message, $wg__err_message)}</div>`);
			$wi__err_message && _subscribe($catch_content__err_message__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), "a1", $wg__err_message);
		}, $scope2_id, "c");
		_html(`<p>Caught: ${_text_mark($scope2_id, "a", err.message, $wg__err_message * 2)}</p>`);
		$wi__err_message && _scope($scope2_id, { g: $catch_content__err_message__closures });
	}, 0, "a3");
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope6_id = _scope_id();
		_portal_attr("body", "data-outer", "pending");
		_portal_resume($scope6_id, "a4", 1);
		_portal_body("body", () => {
			_scope_id();
			_html("<em>early</em>");
		}, $scope6_id, "c");
		_try($scope6_id, "a", () => {
			_scope_reason();
			const $scope9_id = _scope_id();
			_await($scope9_id, "a", rejectAfter(/* @__PURE__ */ new Error("outer"), 2), (v) => {
				_scope_id();
				_html(`<span>${_escape(v)}</span>`);
			}, 0);
		}, () => {
			_scope_reason();
			_scope_id();
			_html("<span>wait</span>");
		}, void 0, "a5");
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("<span>outer catch</span>");
	}, 0, "a6");
	_html("</main>"), _trailers("</body></html>");
}, 1);
