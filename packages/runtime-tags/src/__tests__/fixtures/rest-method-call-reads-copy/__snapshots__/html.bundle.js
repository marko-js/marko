// template.marko
function rows() {
	return [{
		active: true,
		id: "i",
		isActive() {
			return String(this.active);
		}
	}];
}
function count() {
	return this.length;
}
var template_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	forOf(rows(), ({ active, ...rest }) => {
		_scope_id();
		_html(`<p>${_escape(rest.id)} ${_escape(String(rest.hasOwnProperty("active")))} ${_escape(rest.isActive())}</p>`);
	});
	const [first, ...others] = [count, count];
	_html(`<p>${_escape(first.name)} ${_escape(others[0]())}</p>`);
}, 1);
